---
name: update-memory
description: Use when finished work should be recorded in the project's memory so later sessions know what changed and why — the user asks to save, log or sync recent changes (code, config, dependencies, docs) into the project memory or CLAUDE.md.
when_to_use: 'Trigger phrases: "cập nhật bộ nhớ", "lưu thay đổi vào bộ nhớ", "ghi lại những gì đã sửa", "update memory", "đồng bộ CLAUDE.md với code". Optional argument: a git range (e.g. HEAD~3..HEAD) or a short note on why the change was made.'
argument-hint: "[git range | ghi chú lý do]"
allowed-tools:
  - Read
  - Grep
  - Glob
  - Bash(git branch *)
  - Bash(git status *)
  - Bash(git log *)
  - Bash(git diff *)
  - Bash(git rev-parse *)
  - Bash(git merge-base *)
  - Edit(.claude/memory/**)
---

# Cập nhật bộ nhớ dự án

**Đầu vào:** $ARGUMENTS

- Là một git range (`<a>..<b>`, `HEAD~3..HEAD`) → dùng đúng range đó.
- Là câu chữ → đó là ghi chú lý do thay đổi; dùng cho phần "vì sao".
- Trống → tự xác định range ở bước 1.

Bộ nhớ dự án gồm hai nơi, đều nằm trong repo:

| Nơi                                         | Chứa                                                     | Ghi khi                                   |
| ------------------------------------------- | -------------------------------------------------------- | ----------------------------------------- |
| `.claude/memory/changes/<ngày>-<branch>.md` | Một file cho mỗi lần ghi: thay đổi gì, vì sao, lưu ý     | Mỗi lần chạy skill có thay đổi mới        |
| `CLAUDE.md`, `.claude/rules/*.md`           | Kiến thức chung: stack, lệnh, cấu trúc, pattern, quy tắc | Chỉ khi thay đổi làm chúng sai hoặc thiếu |

Mỗi lần ghi là một file riêng nên hai branch không bao giờ sửa cùng một file, và merge không bị conflict.

## 1. Xác định phạm vi thay đổi

1. Liệt kê `.claude/memory/changes/*.md`. Tên file bắt đầu bằng ngày `YYYY-MM-DD`, nên sort theo tên là sort theo thời gian. Đọc vài file mới nhất.
2. Chọn range theo thứ tự dưới đây, dùng trường hợp đầu tiên khớp:
   1. Đầu vào là range → dùng nó.
   2. Đi từ file mới nhất về cũ, tìm file đầu tiên mà hash ở dòng `Commit:` thoả `git merge-base --is-ancestor <hash> HEAD` → range `<hash>..HEAD`.
   3. Có file nhưng không hash nào là tổ tiên của HEAD (branch đã được squash hoặc rebase merge, hoặc commit đã bị amend/rebase) → lấy commit từ ngày của file mới nhất: `git log --since="<YYYY-MM-DD> 00:00" --oneline HEAD`. Range là `<commit cũ nhất trong danh sách>^..HEAD`. Không thu hẹp về chỉ thay đổi chưa commit khi HEAD đã có commit mới.
   4. Chưa có file nào (lần chạy đầu) → `main...HEAD` khi đang ở branch khác `main`; ở `main` thì chỉ lấy thay đổi chưa commit.
3. Luôn cộng thêm thay đổi chưa commit (staged, unstaged, untracked).
4. Thu thập:

   ```bash
   git branch --show-current
   git rev-parse --short HEAD
   git log <range> --oneline
   git diff <range> --stat
   git status --short
   git diff HEAD --stat
   ```

   Không có range commit (chỉ thay đổi chưa commit) thì bỏ hai lệnh có `<range>`. Sau đó đọc diff thật của các file quan trọng (`git diff <range> -- <file>`, `git diff HEAD -- <file>`); file untracked thì đọc trực tiếp.

5. Bỏ qua thay đổi trong chính `.claude/memory/`. So với các file đã có: thay đổi nào đã được ghi (nhất là file ghi khi còn "chưa commit") thì không ghi lại.
6. Không còn gì mới → báo "Không có thay đổi mới" kèm range đã xét, và dừng.

## 2. Hiểu thay đổi

- Nhóm theo khu vực: feature (`src/features/<x>`), service (`src/services/<domain>`), shared, routing và quyền truy cập (`src/app`, `routes.ts`, `proxy.ts`), config và dependency (`package.json`, `next.config.ts`, CI), tài liệu và tooling Claude (`CLAUDE.md`, `.claude/`).
- Với mỗi nhóm, nắm ba điều: thay đổi gì, vì sao (từ commit message, hội thoại hiện tại, ghi chú trong đầu vào), ảnh hưởng tới phần nào khác.
- Bỏ qua thay đổi chỉ format hoặc whitespace và nhiễu trong `yarn.lock`; nhưng vẫn ghi package được thêm, xoá hoặc nâng version.
- Không có căn cứ cho lý do thì ghi "chưa rõ lý do" — không suy đoán.

## 3. Ghi file bộ nhớ

Tạo `.claude/memory/changes/<YYYY-MM-DD>-<branch>.md`, đổi `/` trong tên branch thành `-` (ví dụ `2026-12-08-feat-budget.md`). Nếu file cùng tên đã có (cùng ngày, cùng branch), cập nhật file đó thay vì tạo file mới. Nội dung theo đúng mẫu:

```markdown
# <tiêu đề ngắn>

Branch: <branch>
Commit: <short hash của HEAD>[ + chưa commit]
Range: <range đã dùng>

**Tóm tắt:** 1–2 câu về mục đích của đợt thay đổi.

**Thay đổi**

- **<khu vực>**: <thay đổi gì> — <vì sao>. (`path`, `path`)

**Lưu ý cho lần sau**

- Route hoặc quyền mới, dependency mới, API contract đổi, breaking change, việc còn dở, lỗi đã biết. Ghi "Không có" nếu trống.

**Tài liệu đã cập nhật:** <CLAUDE.md (mục …), .claude/rules/<file> — hoặc "Không">
```

Mỗi file khoảng 25 dòng trở xuống: tóm ý theo hành vi, không dán diff, không liệt kê từng dòng code.

## 4. Đồng bộ CLAUDE.md và rules

| Thay đổi                                                                              | Cập nhật                                                                                |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Thêm, xoá hoặc nâng package                                                           | CLAUDE.md › Tech stack (version lấy từ `yarn.lock`) và dòng "Declared but not imported" |
| Script trong `package.json`, biến môi trường mới                                      | CLAUDE.md › Commands                                                                    |
| Thêm, bỏ hoặc đổi vai trò một thư mục cấp layer (`src/*`, `features/<name>/<folder>`) | CLAUDE.md › Structure                                                                   |
| Code được trích trong Common patterns đổi hình dạng                                   | Snippet tương ứng trong CLAUDE.md › Common patterns                                     |
| Quy ước mới được thống nhất, hoặc quy ước cũ bị bỏ                                    | File phù hợp trong `.claude/rules/`                                                     |
| Feature mới, màn hình mới, sửa lỗi                                                    | Không sửa CLAUDE.md — chỉ ghi file bộ nhớ                                               |

CLAUDE.md và `.claude/rules/` chỉ giữ quy tắc chung cho cả hệ thống — không thêm chi tiết riêng của từng feature.

## 5. Kết thúc

1. Chạy `npx prettier --write` cho các file `.md` vừa sửa.
2. Không commit, không push — người dùng tự quyết.
3. Báo lại: range đã dùng, từng file bộ nhớ đã tạo hoặc sửa (một dòng mỗi file), và tiêu đề vừa ghi.
