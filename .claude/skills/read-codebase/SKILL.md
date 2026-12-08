---
name: read-codebase
description: Use when you need to understand how part of the Flowzone codebase works before changing, reviewing or debugging it, or what the current branch changes compared with main.
when_to_use: 'Trigger phrases: "đọc codebase", "X hoạt động thế nào", "luồng dữ liệu của Y", "tìm hiểu feature Z", "branch này đang làm gì", "đọc code trước khi sửa X". Pass one concrete, self-contained question as the argument — the skill runs in a separate Sonnet subagent that cannot see this conversation.'
argument-hint: "[câu hỏi, tên feature hoặc file]"
model: sonnet
effort: medium
context: fork
agent: Explore
background: false
allowed-tools:
  - Read
  - Grep
  - Glob
  - Bash(git branch *)
  - Bash(git status *)
  - Bash(git log *)
  - Bash(git diff *)
---

# Đọc codebase Flowzone

**Câu hỏi:** $ARGUMENTS

Nếu câu hỏi trống: tóm tắt những gì branch hiện tại thay đổi; nếu đang ở `main` và không có thay đổi, đưa ra bản đồ tổng quan các feature trong `src/features/`.

Bạn chỉ **đọc**. Không tạo/sửa file, không chạy lệnh làm đổi trạng thái (`checkout`, `commit`, `push`, `stash`, `yarn install`, `yarn check`, `yarn build`).

## 1. Nạp bối cảnh

1. Đọc `CLAUDE.md` và mọi file trong `.claude/rules/` — kiến trúc, layer, pattern chuẩn của dự án nằm ở đó. Nếu có `.claude/memory/changes/`, đọc vài file mới nhất (tên bắt đầu bằng ngày) để biết thay đổi gần đây và lý do.
2. Lấy bối cảnh branch:

   ```bash
   git branch --show-current
   git status --short
   git log main..HEAD --oneline
   git diff main...HEAD --stat
   ```

   Nếu đang ở branch khác `main` và có commit riêng, coi các file trong diff là trọng tâm khi chúng liên quan tới câu hỏi.

## 2. Định vị code theo layer

| Câu hỏi về…              | Bắt đầu từ                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------- |
| Một trang / URL          | `src/app/<group>/<path>/page.tsx` → `src/features/<x>/components/pages/`              |
| Quyền truy cập, redirect | `src/shared/config/routes.ts` + `src/proxy.ts`                                        |
| Dữ liệu của một màn hình | `src/features/<x>/hooks/` → `src/services/<domain>/<domain>-api.ts` + `<name>.key.ts` |
| Form, validate           | `src/features/<x>/schemas/` + `hooks/use-<name>-form.ts`                              |
| State toàn cục, realtime | `src/shared/stores/` (`websocket-store`, user, chat…)                                 |
| UI dùng chung, layout    | `src/shared/components/`, `src/app/(user)/layout.tsx`, `src/app/(admin)/layout.tsx`   |
| HTTP, token, refresh     | `src/services/core/`                                                                  |

Lần theo import: Grep tên export để đi từ route → component → hook → API, thay vì đọc lan man. Đọc **trọn** các file nằm trên luồng chính; file phụ chỉ cần lướt.

## 3. Phân tích

- Server hay Client Component (`"use client"`, `dynamic(..., { ssr: false })`).
- Luồng dữ liệu: component → hook → hàm API → query key → cách cache được cập nhật sau mutation (`invalidateQueries` / `setQueryData`).
- Đối chiếu với `.claude/rules/` và ghi lại chỗ lệch, ví dụ: `onSuccess` không kiểm `resp?.data`, query key viết inline, import `axios` ngoài `services/core`, feature import sâu vào feature khác (trừ `features/editor`, ngoại lệ có chủ đích), `shared` import từ `features`, fetch bằng `useEffect` + `useState`. Chỉ ghi chú — không sửa.

## 4. Báo cáo

Viết bằng tiếng Việt, theo đúng 6 mục dưới đây. Mỗi khẳng định về code kèm vị trí `path:line`.

1. **Trả lời ngắn** — 2–4 câu trả lời thẳng câu hỏi.
2. **Bối cảnh branch** — tên branch, số commit so với `main`, file thay đổi liên quan. Ghi "Đang ở `main`, không có thay đổi" nếu đúng như vậy.
3. **Bản đồ file liên quan** — danh sách file theo layer (app → features → services → shared), mỗi file một dòng nêu vai trò.
4. **Luồng hoạt động** — các bước đánh số, từ route/thao tác người dùng tới API rồi ngược về UI.
5. **Pattern & điểm cần chú ý** — pattern đang dùng, chỗ lệch rule, rủi ro nếu sửa.
6. **Điểm bắt đầu đề xuất** — file/hàm nên mở đầu tiên nếu định sửa, kèm lý do một dòng.

Thứ gì không tìm thấy thì ghi "không tồn tại trong codebase" — không đoán.
