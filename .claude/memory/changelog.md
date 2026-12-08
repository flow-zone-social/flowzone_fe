# Changelog — bộ nhớ dự án

Nhật ký thay đổi do skill `update-memory` ghi. Mục mới nhất ở trên cùng; chi tiết đầy đủ xem git history.

## 2026-12-08 · main · Thiết lập tài liệu, tooling Claude và sửa lỗi DEBT

Commit: d8941fb + chưa commit
Range: thay đổi chưa commit trên `main` (lần ghi đầu tiên)

**Tóm tắt:** Thay bộ cấu hình Claude cũ bằng tài liệu chỉ chứa quy tắc chung cho hệ thống, thêm ba skill dùng chung, và sửa lỗi typecheck do thiếu loại giao dịch `DEBT`.

**Thay đổi**

- **Tooling Claude (xoá)**: bỏ `AGENTS.md`, agents `codebase-reader` và `researcher`, skills `api-service` và `create-feat` cũ, cùng `.claude/settings.json` — chủ dự án muốn chỉ giữ quy tắc chung thay vì cấu hình cụ thể. Dự án hiện không còn permission hay hook cấp project.
- **Tài liệu**: viết lại `CLAUDE.md` (tech stack kèm version theo `yarn.lock`, lệnh, một cây cấu trúc có mô tả vai trò, 9 pattern lấy từ code thật) và thêm 5 file quy tắc trong `.claude/rules/` (tự nạp mỗi phiên). (`CLAUDE.md`, `.claude/rules/`)
- **Skills**: `create-feat` dựng feature mới theo thứ tự services → hook → component → page → routes; `read-codebase` đọc code bằng subagent Sonnet chỉ-đọc (`context: fork`, `agent: Explore`); `update-memory` ghi file này. (`.claude/skills/`)
- **Service finance**: thêm `"DEBT"` vào `FinTransactionType` — UI (`transaction-type-badge`, `transaction-item`, `finance-options`) đã dùng `DEBT` nên `tsc` báo 3 lỗi. (`src/services/finance/finance-api.ts`)

**Lưu ý cho lần sau**

- Form thêm giao dịch vẫn chỉ cho `INCOME` / `EXPENSE` (`src/features/finance/schemas/finance-schema.ts`); chưa rõ backend có nhận `DEBT` khi tạo hay không.
- CI chạy `yarn type-check` (`.github/workflows/pr-checks.yml:32`) nhưng script trong `package.json` tên là `typecheck`, nên bước type check của CI sẽ lỗi.
- `next.config.ts` tham chiếu `@svgr/webpack`, nhưng package này chưa được cài. Hiện chưa có file nào import svg nên chưa gây lỗi.

**Tài liệu đã cập nhật:** Không — `CLAUDE.md` và `.claude/rules/` chính là nội dung của đợt này.
