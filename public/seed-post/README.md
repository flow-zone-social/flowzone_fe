# Seed data cho API tạo bài viết (`POST /actions`)

100 bài viết mẫu (ảnh thật tải từ Wikimedia Commons + nội dung viết tay tiếng Việt),
dùng để test API tạo bài viết của backend Spring Boot tại `http://localhost:8080/api/v1`.

Request được viết theo cú pháp REST Client (VS Code extension `humao.rest-client`)
— cũng tương thích với IntelliJ/WebStorm HTTP Client (chỉ khác cách inject biến môi trường).

## Nội dung

- `00-auth.http` — login + lấy thông tin tài khoản (userId)
- `01-layout-0-images.http` — 15 bài không ảnh (chỉ text)
- `02-layout-1-image.http` — 35 bài 1 ảnh
- `03-layout-2-images.http` — 20 bài 2 ảnh
- `04-layout-3-images.http` — 15 bài 3 ảnh
- `05-layout-4-images.http` — 10 bài 4 ảnh
- `06-layout-5-images.http` — 5 bài 5 ảnh
- `image-credits.json` — nguồn/tác giả/license của từng ảnh (Wikimedia Commons, phần lớn CC BY/CC BY-SA/CC0/Public domain)
- `http-client.env.json` — biến môi trường `baseUrl` cho IntelliJ HTTP Client

→ Tổng **100 bài / 185 ảnh**, phủ đủ 20 chủ đề: du lịch, biển, núi, ẩm thực, cà phê,
thú cưng, gia đình/bạn bè, thể thao, công việc, thời trang, nghệ thuật, sự kiện,
thành phố về đêm, thiên nhiên, sách, công nghệ, xe/road trip, mùa mưa, động vật
hoang dã, kiến trúc. Ảnh nằm ở `public/images/post/`.

## Cách chạy

1. Cài extension **REST Client** (VS Code) hoặc dùng **HTTP Client** có sẵn trong
   IntelliJ/WebStorm.
2. Mở `00-auth.http`, sửa `@username` / `@password` thành một tài khoản **có thật**
   trong DB test của bạn (API không có endpoint public để tạo user ở đây).
3. Chạy lần lượt 2 request trong `00-auth.http`:
   - `Login` → copy giá trị `data.accessToken` trong response.
   - `Lấy thông tin tài khoản hiện tại` → copy giá trị `data.id` trong response.
4. Mở từng file `01-layout-*.http` đến `06-layout-*.http`, dán 2 giá trị trên vào
   `@token` và `@userId` ở đầu file (thay cho `PASTE_ACCESS_TOKEN_FROM_00-auth.http` /
   `PASTE_USER_ID_FROM_00-auth.http`).
5. Chạy từng request (`Send Request` phía trên mỗi khối `###`), hoặc chạy cả file.

**Lưu ý:** access token thường hết hạn sau một khoảng thời gian — nếu gặp lỗi 401 khi
đang chạy dở, quay lại bước 3 lấy token mới rồi dán lại vào các file còn lại.

## Format request (khớp đúng `createPostFormData` ở frontend)

`POST {{baseUrl}}/actions`, `multipart/form-data`, field:

- `userId` — id tài khoản đang đăng nhập
- `text` — plain text, nhiều đoạn nối bằng dòng trống (giống `editor.getText()`)
- `html` — mỗi đoạn bọc trong `<p>...</p>` (giống `editor.getHTML()` của preset bài viết — không bold/italic/underline)
- `media` — 0 đến 5 file ảnh (field lặp lại nhiều lần), bỏ qua hoàn toàn nếu bài không có ảnh

## Về ảnh

Ảnh là ảnh thật (không phải ảnh dummy/placeholder) tải từ Wikimedia Commons theo từ
khoá khớp với nội dung từng bài, resize về chiều rộng ~480px để nhẹ repo (~13MB cho
cả 185 ảnh). Phần lớn license CC BY / CC BY-SA / CC0 / Public domain — xem chi tiết
nguồn, tác giả, license từng ảnh trong `image-credits.json`. Chỉ dùng cho mục đích
test/dev nội bộ, không dùng để publish công khai mà không kiểm tra lại điều khoản
license (một số ảnh CC BY-SA yêu cầu ghi nguồn khi tái sử dụng).
