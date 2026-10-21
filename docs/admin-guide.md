# Hướng dẫn sử dụng — Admin Panel

Hướng dẫn từng bước cho các tính năng dành cho quản trị viên (admin).

## Mục lục

1. [Khiếu nại](#1-khiếu-nại)
2. [Quản lý người dùng](#2-quản-lý-người-dùng)
3. [Thống kê](#3-thống-kê)
4. [Cài đặt chính sách](#4-cài-đặt-chính-sách)
5. [Quản lý FAQ](#5-quản-lý-faq)
6. [Hồ sơ quản trị viên](#6-hồ-sơ-quản-trị-viên)

---

## 1. Khiếu nại
Route: `/admin/complaint`

1. Vào mục "Khiếu nại" để xem danh sách báo cáo vi phạm (người báo cáo, loại, đối tượng bị báo cáo, nội dung, số lượt, ngày).
2. Lọc theo loại: "Tất cả" / "Bài viết" / "Người dùng".
3. Tìm kiếm: nhập từ khóa vào ô "Tìm kiếm".
4. Nhấn vào tên/bài viết bị báo cáo để xem hồ sơ hoặc bài viết liên quan.
5. Đánh dấu đã xử lý: nhấn biểu tượng bút chì ở cột "Hành động" (chấm đỏ báo chưa xử lý sẽ biến mất).
6. Ẩn khỏi danh sách: nhấn biểu tượng thùng rác ở cột "Hành động".

Lưu ý: Nhấn thùng rác chỉ ẩn dòng đó trên trình duyệt, không xóa dữ liệu thật — tải lại trang sẽ thấy lại.

---

## 2. Quản lý người dùng
Route: `/admin/user-management`

1. Xem danh sách tài khoản người dùng (tên, tên đăng nhập, email, ngày tạo, hoạt động cuối).
2. Lọc theo trạng thái: "Tất cả" / "Bị cấm" / "Bình thường".
3. Tìm kiếm theo bất kỳ cột nào trong bảng.
4. Cấm hoặc mở chặn tài khoản: nhấn biểu tượng thùng rác ở cột "Hành động" (nhấn lại để bỏ chặn; biểu tượng chuyển màu đỏ khi tài khoản đang bị chặn).

Lưu ý: Thao tác cấm/mở chặn áp dụng ngay lập tức, không có bước xác nhận trung gian.

---

## 3. Thống kê
Route: `/admin/reports`

1. Xem các biểu đồ thống kê: số bài đăng, tài khoản mới, khiếu nại, tỷ lệ giới tính, và bảng xếp hạng KOL (theo số người theo dõi).
2. Chọn nhanh khoảng thời gian: "Hôm nay" / "7 ngày trước" / "14 ngày trước" / "Tháng trước" / "Từ đầu năm".
3. Hoặc tự chọn khoảng thời gian ở ô "Từ ngày" / "Đến ngày" rồi nhấn nút "Thống kê".
4. Nhấn "Đặt lại" để hủy bộ lọc thời gian đang áp dụng.
5. Nhấn vào tên hoặc tên đăng nhập của một KOL trong bảng xếp hạng để xem trang cá nhân của họ.

---

## 4. Cài đặt chính sách
Route: `/admin/policy-setting`

1. Xem danh sách chính sách/quy định vi phạm (tên, trạng thái).
2. Lọc theo trạng thái: "Tất cả" / "Hoạt động" / "Đã xóa".
3. Tìm kiếm theo tên chính sách.
4. Thêm mới: nhấn "Thêm", nhập nội dung chính sách, nhấn dấu tích để lưu (hoặc nhấn X để hủy).
5. Sửa: nhấn biểu tượng bút chì trên dòng cần sửa, chỉnh sửa nội dung, nhấn dấu tích để lưu (hoặc X để hủy).
6. Xóa (vô hiệu hóa): nhấn biểu tượng thùng rác trên dòng đang ở trạng thái "Hoạt động".

Lưu ý: Xóa chỉ chuyển trạng thái chính sách sang "Đã xóa" (vô hiệu hóa), không xóa vĩnh viễn dữ liệu. Với chính sách đã ở trạng thái "Đã xóa", nút thùng rác bị vô hiệu (không thao tác được thêm).

---

## 5. Quản lý FAQ
Route: `/admin/faqs`

Quản lý nội dung FAQ, Tutorial (bài hướng dẫn) và About Us (giới thiệu) — cả 3 loại dùng chung một màn hình, chia theo tab.

1. Vào mục "Quản lý FAQ" để xem danh sách, mặc định mở tab "FAQ" — chuyển tab để xem "Tutorial" / "About Us".
2. Tìm kiếm trong danh sách bằng ô "Tìm kiếm FAQ" ở góc phải (lọc tức thời trên dữ liệu tab đang mở).
3. Nhấn nút "Thêm" để tạo mới thuộc loại đang xem; điền Tên, Mô tả (tùy chọn), Loại, Nội dung (rich text) rồi nhấn "Lưu".
4. Nhấn biểu tượng bút chì trên một dòng để chỉnh sửa; sửa xong nhấn "Lưu".
5. Nhấn biểu tượng thùng rác trên một dòng để xóa, xác nhận trong hộp thoại hiện ra.

Lưu ý: Xóa không thể khôi phục lại. Xem hướng dẫn chi tiết và các câu hỏi thường gặp về tính năng này tại [`docs/faq-feature-guide.md`](./faq-feature-guide.md).

---

## 6. Hồ sơ quản trị viên
Route: `/admin/profile`

1. Đổi ảnh đại diện: nhấn "Thay ảnh đại diện", chọn tệp ảnh từ thiết bị.
2. Cập nhật thông tin: nhập Tên, Họ, chọn Ngày/Tháng/Năm sinh, chọn Giới tính, nhập Địa chỉ.
3. (Tùy chọn) Đổi mật khẩu: nhập Mật khẩu cũ, Mật khẩu mới, Nhập lại mật khẩu mới — nhấn biểu tượng con mắt ở từng ô để hiện/ẩn.
4. Nhấn nút "Cập nhật thông tin" để lưu.

Lưu ý: Tên đăng nhập và email chỉ hiển thị, không sửa được ở trang này. Nếu để trống các ô mật khẩu, hệ thống chỉ cập nhật thông tin cá nhân và không đổi mật khẩu.
