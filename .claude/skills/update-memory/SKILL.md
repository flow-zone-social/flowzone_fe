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

| File                              | Chứa                                                     | Ghi khi                                   |
| --------------------------------- | -------------------------------------------------------- | ----------------------------------------- |
| `.claude/memory/changelog.md`     | Nhật ký thay đổi, mục mới nhất ở trên cùng               | Mỗi lần chạy skill có thay đổi mới        |
| `CLAUDE.md`, `.claude/rules/*.md` | Kiến thức chung: stack, lệnh, cấu trúc, pattern, quy tắc | Chỉ khi thay đổi làm chúng sai hoặc thiếu |

## 1. Xác định phạm vi thay đổi

1. Đọc `.claude/memory/changelog.md` nếu có. Lấy hash ở dòng `Commit:` của mục trên cùng → `<last>`.
2. Chọn range:
   - Đầu vào là range → dùng nó.
   - Có `<last>` và `git merge-base --is-ancestor <last> HEAD` thành công → `<last>..HEAD`.
   - Chưa có `<last>` (lần chạy đầu) hoặc `<last>` không còn là tổ tiên của HEAD (đã rebase) → `main...HEAD` khi đang ở branch khác `main`; ở `main` thì chỉ lấy thay đổi chưa commit.
   - Luôn cộng thêm thay đổi chưa commit (staged, unstaged, untracked).
3. Thu thập:

   ```bash
   git branch --show-current
   git rev-parse --short HEAD
   git log <range> --oneline
   git diff <range> --stat
   git status --short
   git diff HEAD --stat
   ```

   Sau đó đọc diff thật của các file quan trọng (`git diff <range> -- <file>`, `git diff HEAD -- <file>`); file untracked thì đọc trực tiếp.

4. Bỏ qua thay đổi trong chính `.claude/memory/`. Nếu mục trên cùng được ghi khi còn "chưa commit", phần đã ghi ở đó không ghi lại — chỉ sửa mục đó khi nội dung thực sự khác đi.
5. Không còn gì mới → báo "Không có thay đổi mới kể từ `<last>`" và dừng.

## 2. Hiểu thay đổi

- Nhóm theo khu vực: feature (`src/features/<x>`), service (`src/services/<domain>`), shared, routing và quyền truy cập (`src/app`, `routes.ts`, `proxy.ts`), config và dependency (`package.json`, `next.config.ts`, CI), tài liệu và tooling Claude (`CLAUDE.md`, `.claude/`).
- Với mỗi nhóm, nắm ba điều: thay đổi gì, vì sao (từ commit message, hội thoại hiện tại, ghi chú trong đầu vào), ảnh hưởng tới phần nào khác.
- Bỏ qua thay đổi chỉ format hoặc whitespace và nhiễu trong `yarn.lock`; nhưng vẫn ghi package được thêm, xoá hoặc nâng version.
- Không có căn cứ cho lý do thì ghi "chưa rõ lý do" — không suy đoán.

## 3. Ghi vào changelog

Nếu `.claude/memory/changelog.md` chưa có, tạo với phần đầu:

```markdown
# Changelog — bộ nhớ dự án

Nhật ký thay đổi do skill `update-memory` ghi. Mục mới nhất ở trên cùng; chi tiết đầy đủ xem git history.
```

Chèn mục mới ngay dưới phần đầu, theo đúng mẫu:

```markdown
## YYYY-MM-DD · <branch> · <tiêu đề ngắn>

Commit: <short hash của HEAD>[ + chưa commit]
Range: <range đã dùng>

**Tóm tắt:** 1–2 câu về mục đích của đợt thay đổi.

**Thay đổi**

- **<khu vực>**: <thay đổi gì> — <vì sao>. (`path`, `path`)

**Lưu ý cho lần sau**

- Route hoặc quyền mới, dependency mới, API contract đổi, breaking change, việc còn dở, lỗi đã biết. Ghi "Không có" nếu trống.

**Tài liệu đã cập nhật:** <CLAUDE.md (mục …), .claude/rules/<file> — hoặc "Không">
```

Mỗi mục khoảng 25 dòng trở xuống: tóm ý theo hành vi, không dán diff, không liệt kê từng dòng code.

## 4. Đồng bộ CLAUDE.md và rules

| Thay đổi                                                                              | Cập nhật                                                                                |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Thêm, xoá hoặc nâng package                                                           | CLAUDE.md › Tech stack (version lấy từ `yarn.lock`) và dòng "Declared but not imported" |
| Script trong `package.json`, biến môi trường mới                                      | CLAUDE.md › Commands                                                                    |
| Thêm, bỏ hoặc đổi vai trò một thư mục cấp layer (`src/*`, `features/<name>/<folder>`) | CLAUDE.md › Structure                                                                   |
| Code được trích trong Common patterns đổi hình dạng                                   | Snippet tương ứng trong CLAUDE.md › Common patterns                                     |
| Quy ước mới được thống nhất, hoặc quy ước cũ bị bỏ                                    | File phù hợp trong `.claude/rules/`                                                     |
| Feature mới, màn hình mới, sửa lỗi                                                    | Không sửa CLAUDE.md — chỉ ghi changelog                                                 |

CLAUDE.md và `.claude/rules/` chỉ giữ quy tắc chung cho cả hệ thống — không thêm chi tiết riêng của từng feature.

## 5. Kết thúc

1. Chạy `npx prettier --write` cho các file `.md` vừa sửa.
2. Không commit, không push — người dùng tự quyết.
3. Báo lại: range đã dùng, từng file bộ nhớ đã sửa (một dòng mỗi file), và tiêu đề mục changelog vừa thêm.
