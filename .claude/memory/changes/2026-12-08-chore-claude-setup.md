# Thiết lập tài liệu, tooling Claude và sửa lỗi DEBT

Branch: chore/claude-setup
Commit: 66067fa + chưa commit
Range: d8941fb..66067fa (1a38542, 66067fa) + các bản sửa sau review PR 10

**Tóm tắt:** Thay bộ cấu hình Claude cũ bằng tài liệu chỉ chứa quy tắc chung cho hệ thống, thêm ba skill dùng chung, và sửa lỗi typecheck do thiếu loại giao dịch `DEBT`.

**Thay đổi**

- **Tooling Claude (xoá)**: bỏ `AGENTS.md`, agents `codebase-reader` và `researcher`, skills `api-service` và `create-feat` cũ, cùng `.claude/settings.json` — chủ dự án muốn chỉ giữ quy tắc chung thay vì cấu hình cụ thể. Dự án hiện không còn permission hay hook cấp project.
- **Tài liệu**: viết lại `CLAUDE.md` (tech stack kèm version theo `yarn.lock`, lệnh, một cây cấu trúc có mô tả vai trò, 9 pattern lấy từ code thật) và thêm 5 file quy tắc trong `.claude/rules/` (tự nạp mỗi phiên). (`CLAUDE.md`, `.claude/rules/`)
- **Skills**: `create-feat` dựng feature mới theo thứ tự services → hook → component → page → routes; `read-codebase` đọc code bằng subagent Sonnet chỉ-đọc (`context: fork`, `agent: Explore`); `update-memory` ghi bộ nhớ dự án. (`.claude/skills/`)
- **Service finance**: thêm `"DEBT"` vào `FinTransactionType` — UI (`transaction-type-badge`, `transaction-item`, `finance-options`) đã dùng `DEBT` nên `tsc` báo 3 lỗi. (`src/services/finance/finance-api.ts`)
- **Sửa sau review PR 10**:
  - Tài liệu: API `ApiResponse<null>` kiểm `statusCode` 2xx thay vì `resp?.data`; chỉ format file đã sửa thay vì `yarn check` (khoảng 80 file trong `src/` chưa sạch Prettier); pattern form giữ `isolateSubmit`; ghi lại ngoại lệ `features/editor`; sửa đường dẫn layout admin.
  - `update-memory`: mỗi lần ghi là một file trong `.claude/memory/changes/` để tránh conflict giữa các branch, và có fallback theo ngày khi branch đã squash/rebase.
  - Config: CI gọi `yarn typecheck`; `yarn analyze` chuyển sang `next experimental-analyze` (script cũ không có analyzer và lỗi trên Windows); khôi phục `AGENTS.md`.
  - File: `CLAUDE.md`, `.claude/`, `.github/workflows/pr-checks.yml`, `package.json`, `AGENTS.md`.

**Lưu ý cho lần sau**

- Form thêm giao dịch vẫn chỉ cho `INCOME` / `EXPENSE` (`src/features/finance/schemas/finance-schema.ts`); chưa rõ backend có nhận `DEBT` khi tạo hay không.
- Khoảng 80 file trong `src/` chưa sạch Prettier; nếu muốn format toàn bộ, làm trong một commit riêng.
- `next.config.ts` tham chiếu `@svgr/webpack`, nhưng package này chưa được cài. Hiện chưa có file nào import svg nên chưa gây lỗi.

**Tài liệu đã cập nhật:** `CLAUDE.md` (Commands, Structure, pattern 5 và 6, Project memory), `.claude/rules/` (architecture, code-style, data-and-state, git-workflow).
