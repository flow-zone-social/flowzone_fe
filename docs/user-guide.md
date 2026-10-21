# Hướng dẫn sử dụng — Fsocial

Hướng dẫn từng bước cho các tính năng dành cho người dùng thông thường.

## Mục lục

1. [Đăng nhập / Đăng ký](#1-đăng-nhập--đăng-ký)
2. [Bảng tin & Bài viết](#2-bảng-tin--bài-viết)
3. [Trang cá nhân & Theo dõi](#3-trang-cá-nhân--theo-dõi)
4. [Tìm kiếm & Thông báo](#4-tìm-kiếm--thông-báo)
5. [Nhắn tin & Trợ lý ảo](#5-nhắn-tin--trợ-lý-ảo)
6. [Cài đặt tài khoản](#6-cài-đặt-tài-khoản)

---

## 1. Đăng nhập / Đăng ký

### Đăng nhập

Route: `/login`

1. Nhập tên đăng nhập hoặc email vào ô "Tên đăng nhập/Email".
2. Nhập mật khẩu vào ô "Mật khẩu".
3. Nhấn nút "Đăng nhập" (hoặc nhấn Enter).

Lưu ý: Nếu sai tên đăng nhập/email hoặc mật khẩu, lỗi hiển thị ngay dưới ô mật khẩu. Nếu tài khoản bị khóa, hệ thống báo "Tài khoản đã bị khóa". Đăng nhập thành công sẽ chuyển thẳng về trang chủ. Có link "Quên mật khẩu?" và "Tạo tài khoản mới" ngay trên form.

### Đăng ký

Route: `/signup` — form gồm 3 bước nhập liệu, bước 4 chỉ là màn hình thông báo thành công.

**Bước 1 — Thông tin cá nhân:**

1. Nhập "Tên" và "Họ".
2. Chọn Ngày, Tháng, Năm sinh.
3. Chọn Giới tính.
4. Nhấn "Tiếp theo".

**Bước 2 — Thông tin đăng nhập:** 5. Kiểm tra/sửa "Tên đăng nhập" (hệ thống tự điền gợi ý từ Tên + Họ). 6. Nhập "Email". 7. Nhập "Mật khẩu". 8. Nhập lại "Mật khẩu" ở ô "Nhập lại Mật khẩu". 9. Nhấn "Tiếp theo" (có thể nhấn "Quay lại" để sửa bước 1).

**Bước 3 — Xác minh tài khoản:** 10. Kiểm tra email để nhận mã OTP gồm 4 số. 11. Nhập mã OTP vào 4 ô. 12. Nhấn "Xác nhận" (có thể nhấn "Quay lại" để sửa bước 2).

Sau khi xác nhận thành công, hiển thị thông báo "Đã tạo tài khoản thành công" và tự động chuyển về trang đăng nhập.

Lưu ý: Tên/Họ tối đa 13 ký tự, không chứa số hoặc ký tự đặc biệt. Mật khẩu 8-20 ký tự, phải có cả chữ và số; nhập lại mật khẩu phải khớp. Ở bước 2, nếu tên đăng nhập hoặc email đã tồn tại, lỗi hiển thị ngay tại ô tương ứng.

### Quên mật khẩu

Route: `/forgot-password` — gồm 2 bước nhập liệu, bước 3 là màn hình thông báo thành công.

**Bước 1 — Xác minh tài khoản:**

1. Nhập "Email" đã đăng ký.
2. Nhấn "Gửi mã" để nhận OTP.
3. Kiểm tra email để nhận mã OTP gồm 4 số, nhập vào 4 ô OTP.
4. Nhấn "Xác nhận".

**Bước 2 — Đổi mật khẩu:** 5. Nhập "Mật khẩu mới". 6. Nhập lại mật khẩu ở ô "Nhập lại Mật khẩu". 7. Nhấn "Xác nhận" (có thể nhấn "Quay lại" để nhập lại email/OTP).

Sau khi đổi thành công, hiển thị thông báo "Đã đổi mật khẩu thành công" và tự động chuyển về trang đăng nhập.

Lưu ý: Sau khi nhấn "Gửi mã", nút đổi thành "Gửi lại (x giây)" và không bấm lại được cho tới khi đếm ngược kết thúc. Mật khẩu mới 8-20 ký tự, phải có cả chữ và số; nhập lại phải khớp mật khẩu mới.

### Đăng nhập bằng Google

Xuất hiện trên trang `/login` và `/signup`.

1. Nhấn nút "Sign in with Google" trên form — hoặc chọn tài khoản trong popup Google One Tap tự hiện ở góc màn hình khi vào các trang đăng nhập/đăng ký.
2. Chọn tài khoản Google muốn dùng để đăng nhập.

Hệ thống tự xác thực và tải lại trang sau khi đăng nhập thành công.

Lưu ý: Nếu tài khoản bị khóa, hệ thống báo "Tài khoản đã bị khóa"; các lỗi đăng nhập khác báo chung "Không thể đăng nhập".

---

## 2. Bảng tin & Bài viết

### Xem bảng tin

Route: `/`

1. Đăng nhập và vào trang chủ, bảng tin bài viết của những người bạn theo dõi sẽ tự động hiển thị.
2. Cuộn xuống để xem thêm bài viết — hệ thống tự động tải thêm bài khi cuộn gần tới cuối danh sách.

### Đăng bài viết mới

1. Ở đầu bảng tin, nhấn vào thẻ "Tạo tin".
2. Trong khung soạn bài hiện ra, nhập nội dung bài viết vào ô văn bản ("Hôm nay của bạn thế nào ....").
3. (Tùy chọn) Nhấn vào khung "Chọn hoặc kéo thả ảnh/video vào đây" để chọn ảnh/video từ máy, hoặc kéo thả trực tiếp file vào khung này. Có thể chọn nhiều ảnh/video cùng lúc.
4. Sau khi đã thêm ảnh/video, có thể nhấn nút "Chỉnh sửa" để xem lại từng ảnh/video đã chọn và nhấn nút X trên từng ảnh để xóa bớt; nhấn "Quay lại" để trở về màn hình soạn bài.
5. Có thể tiếp tục thêm ảnh/video bằng cách nhấn vào biểu tượng hình ảnh ở dòng "Thêm vào bài viết của bạn".
6. Nhấn nút "Đăng bài" để đăng.

### Thích / Bỏ thích bài viết

1. Trên mỗi bài viết trong bảng tin (hoặc trong khung xem chi tiết/bình luận), nhấn vào biểu tượng trái tim để thích bài viết.
2. Nhấn lại vào biểu tượng trái tim để bỏ thích.

### Xem chi tiết & Bình luận bài viết

1. Trên bài viết, nhấn vào biểu tượng bình luận để mở khung xem chi tiết bài viết (hiển thị đầy đủ nội dung, ảnh/video dạng có thể trượt qua lại, và danh sách bình luận).
2. Nhập nội dung vào ô "Viết bình luận" ở cuối khung.
3. Nhấn nút gửi (biểu tượng máy bay giấy), hoặc nhấn Enter trên máy tính, để đăng bình luận.

Lưu ý: Nếu chưa có bình luận nào, hệ thống hiển thị "Hãy là người đầu tiên bình luận bài viết này".

### Thích / Trả lời bình luận

1. Trong khung bình luận, nhấn vào biểu tượng trái tim cạnh mỗi bình luận để thích/bỏ thích bình luận đó.
2. Nhấn nút "Phản hồi" dưới một bình luận — nội dung ô nhập sẽ tự điền sẵn tên người được trả lời; nhập thêm nội dung rồi nhấn nút gửi để đăng phản hồi.
3. Có thể nhấn nút X trên thanh "Đang phản hồi [tên]" để hủy trả lời và quay lại bình luận bình thường.
4. Với bình luận đã có phản hồi, nhấn "Xem phản hồi" để tải và hiển thị các phản hồi bên dưới.

### Đăng lại bài viết (Repost)

1. Trên bài viết, nhấn vào biểu tượng đăng lại (mũi tên vòng).
2. (Tùy chọn) Nhập thêm nội dung/lời bình của bạn vào ô văn bản.
3. Nhấn nút "Đăng lại" để chia sẻ bài viết đó lên trang cá nhân/bảng tin của bạn.

### Sửa / Xóa bài viết

Chỉ áp dụng với bài viết do chính bạn đăng.

1. Trên bài viết của bạn, nhấn vào biểu tượng "..." (ba chấm) ở góc trên bên phải bài viết.
2. Chọn "Chỉnh sửa" để mở khung sửa nội dung, chỉnh sửa văn bản rồi nhấn "Lưu thay đổi" (hoặc "Hủy bỏ" để đóng mà không lưu).
3. Chọn "Xóa bài" để mở hộp xác nhận, nhấn "Xác nhận xóa" để xóa hẳn bài viết (hoặc "Hủy bỏ xóa" để hủy).

Lưu ý: Không thể lưu chỉnh sửa nếu nội dung bài viết để trống. Bài viết sau khi xóa không thể khôi phục lại.

### Báo cáo bài viết

Chỉ áp dụng với bài viết của người khác.

1. Trên bài viết của người khác, nhấn vào biểu tượng "..." (ba chấm).
2. Chọn "Báo cáo".
3. Chọn một lý do báo cáo trong danh sách.
4. Nhấn nút "Gửi báo cáo".

Lưu ý: Phải chọn lý do trước khi gửi, nếu chưa chọn hệ thống báo "Vui lòng chọn lý do báo cáo".

---

## 3. Trang cá nhân & Theo dõi

### Xem trang cá nhân

Route: `/profile` (trang của bạn), `/profile?id=<mã người dùng>` (trang người khác)

1. Nhấn vào tên hoặc ảnh đại diện của một người dùng bất kỳ (bài viết, bình luận, kết quả tìm kiếm, thông báo...) để mở trang cá nhân của họ, hoặc nhấn mục "Trang cá nhân" trên thanh điều hướng để xem trang của chính mình.
2. Xem ảnh bìa, ảnh đại diện, tên hiển thị, số người theo dõi và tiểu sử ở đầu trang.
3. Nhấn vào các thẻ "Bài đăng", "Hình ảnh", "Video", "Người theo dõi" (và "Đã tương tác" nếu đang xem trang của chính mình) để chuyển đổi nội dung hiển thị.
4. Cuộn xuống cuối danh sách trong mỗi thẻ để tự động tải thêm bài đăng/hình ảnh/video.
5. Ở thẻ "Hình ảnh" hoặc "Video", nhấn vào một ảnh/video để xem phóng to toàn màn hình.

### Chỉnh sửa thông tin cá nhân

Route: `/profile` (ảnh đại diện, ảnh bìa), `/setting/infomation` (tiểu sử, họ tên, giới tính, ngày sinh, địa chỉ)

1. Đổi ảnh đại diện: trên trang cá nhân của bạn, nhấn biểu tượng bút chì trên ảnh đại diện, chọn ảnh từ thiết bị, xem trước rồi nhấn "Xác nhận".
2. Đổi ảnh bìa: nhấn nút "Đổi ảnh bìa" ở góc ảnh bìa, chọn ảnh từ thiết bị, kéo/phóng để cắt ảnh vừa khung rồi nhấn "Xác nhận".
3. Đổi tiểu sử, họ tên, giới tính, ngày sinh, địa chỉ: nhấn biểu tượng dấu ba chấm (⋯) trên trang cá nhân, chọn "Thông tin cá nhân", nhấn nút "Thay đổi thông tin" để mở chế độ chỉnh sửa, cập nhật các trường cần thiết rồi nhấn nút "Cập nhật" để lưu.

Lưu ý: Họ và Tên không được để trống; phải chọn ngày sinh trước khi lưu thông tin.

### Theo dõi / Bỏ theo dõi người dùng

Route: `/profile?id=<mã người dùng>`

1. Vào trang cá nhân của người khác.
2. Nếu chưa theo dõi, nhấn nút "Theo dõi" cạnh ảnh đại diện để theo dõi người dùng đó.
3. Nếu đã theo dõi, nhấn biểu tượng dấu ba chấm (⋯) rồi nhấn nút "Đang theo dõi" để bỏ theo dõi.

### Xem danh sách người theo dõi

Route: `/profile` hoặc `/profile?id=<mã người dùng>`

1. Trên trang cá nhân, nhấn thẻ "Người theo dõi".
2. Xem lưới danh sách người theo dõi kèm ảnh đại diện và tên hiển thị.

### Báo cáo người dùng

Route: `/profile?id=<mã người dùng>`

1. Vào trang cá nhân của người khác, nhấn biểu tượng dấu ba chấm (⋯).
2. Nhấn "Báo cáo".
3. Điền nội dung báo cáo và gửi.

### Xem bảng tin từ người đang theo dõi

Route: `/follow`

1. Vào trang "Theo dõi".
2. Nhấn vào khung "Bạn đang nghĩ gì?" ở đầu trang để mở popup tạo bài viết mới.
3. Cuộn xuống để xem và tự động tải thêm các bài đăng của những người bạn đang theo dõi.

---

## 4. Tìm kiếm & Thông báo

### Tìm kiếm

Vị trí: trang "Tìm kiếm" (biểu tượng kính lúp trên sidebar trái ở máy tính, hoặc thanh điều hướng dưới cùng trên điện thoại).

1. Nhấn vào mục "Tìm kiếm" trên thanh điều hướng để mở trang tìm kiếm.
2. Nhấn vào ô "Tìm kiếm..." và nhập từ khóa (tên người dùng hoặc nội dung bài viết).
3. Chọn tab "Bài viết" để xem các bài viết liên quan đến từ khóa, hoặc chọn tab "Mọi người" để xem danh sách người dùng phù hợp.
4. Ở tab "Bài viết": cuộn xuống cuối danh sách để tự động tải thêm bài viết; nhấn vào một bài viết để xem chi tiết.
5. Ở tab "Mọi người": cuộn xuống cuối danh sách để tự động tải thêm người dùng; nhấn vào một người dùng để mở trang cá nhân của họ.

Lưu ý: Hệ thống chỉ tìm kiếm sau khi ngừng gõ khoảng 0,8 giây; nếu ô tìm kiếm đang trống, trang chỉ hiển thị gợi ý "Nhập từ khóa để tìm bài viết hoặc người dùng" và không trả kết quả nào.

### Xem thông báo

Vị trí: cột "Thông báo" hiển thị bên cạnh nội dung ở trang chủ (chỉ hiển thị trên màn hình máy tính/tablet, không hiển thị trên điện thoại). Biểu tượng chuông (kèm chấm báo số thông báo chưa đọc) có ở sidebar trái (máy tính) và thanh điều hướng dưới cùng (điện thoại).

1. Vào "Trang chủ".
2. Trên máy tính (màn hình từ cỡ trung trở lên), danh sách thông báo tự hiển thị sẵn ở cột bên phải, không cần bấm gì thêm.
3. Số lượng thông báo chưa đọc hiển thị dưới dạng chấm màu trên biểu tượng chuông.
4. Cuộn xuống cuối danh sách thông báo để tự động tải thêm các thông báo cũ hơn.
5. Nhấn vào ảnh đại diện trong một thông báo để mở trang cá nhân của người liên quan đến thông báo đó.

Lưu ý: Trên điện thoại, biểu tượng chuông chỉ hiện số thông báo chưa đọc chứ chưa mở được danh sách thông báo chi tiết. Thông báo chưa đọc hiển thị bình thường, thông báo đã đọc được tô nền mờ hơn — hiện chưa có thao tác để tự đánh dấu đã đọc.

---

## 5. Nhắn tin & Trợ lý ảo

### Mở trang nhắn tin

Route: `/message`

1. Vào menu điều hướng chính → mục "Tin nhắn". Danh sách cuộc trò chuyện hiển thị ở cột bên trái, khung chat hiển thị bên phải (trên điện thoại, hai phần này chiếm toàn màn hình và chuyển qua lại khi chọn).

### Bắt đầu cuộc trò chuyện mới với một người dùng

1. Nhấn vào ô "Tìm theo tên hiển thị" phía trên danh sách hội thoại.
2. Gõ tên người muốn nhắn tin, danh sách gợi ý hiện ra bên dưới.
3. Nhấn chọn người dùng trong danh sách gợi ý.
4. Nếu đã từng nhắn tin với người này trước đó, khung chat cũ sẽ mở lại; nếu chưa, khung chat trống hiện ra để bắt đầu.

Lưu ý: Với cuộc trò chuyện mới, cuộc trò chuyện chỉ thực sự được tạo và xuất hiện trong danh sách sau khi gửi tin nhắn đầu tiên.

### Mở lại một cuộc trò chuyện đã có

1. Nhấn vào một mục trong danh sách cuộc trò chuyện bên trái để mở khung chat tương ứng.

### Gửi tin nhắn

1. Nhấn vào ô soạn tin ở cuối khung chat, gõ nội dung.
2. Nhấn phím Enter hoặc nhấn nút gửi (icon mũi tên) ở cuối ô soạn tin để gửi.

Lưu ý: Không gửi được tin nhắn trống (chỉ khoảng trắng). Cuộn lên đầu khung chat để tự động tải thêm tin nhắn cũ hơn. Tin nhắn gửi thất bại hiển thị mờ kèm icon mũi tên xoay — nhấn vào icon đó để gửi lại.

### Xem trạng thái đang hoạt động và tin nhắn chưa đọc

1. Chấm xanh trên avatar của cuộc trò chuyện 1-1 cho biết người đó đang online.
2. Số hiển thị dạng huy hiệu trên mục hội thoại là số tin nhắn chưa đọc; số này biến mất khi mở cuộc trò chuyện đó.

### Mở khung chat với trợ lý ảo

Vị trí: nút tròn nổi (avatar Flowzone) ở góc dưới bên phải màn hình, hiển thị trong khu vực Trang chủ.

1. Nhấn vào nút tròn nổi để mở khung chat với trợ lý ảo Flowzone.

### Gửi câu hỏi cho trợ lý ảo

1. Nhấn vào ô nhập ở cuối khung chat, gõ câu hỏi.
2. Nhấn phím Enter (không giữ Shift) hoặc nhấn nút gửi (icon mũi tên tròn) để gửi câu hỏi.

Lưu ý: Câu hỏi tối đa 1000 ký tự (bộ đếm ký tự hiện ra khi gõ quá 800 ký tự); không gửi được khi ô nhập trống hoặc khi trợ lý đang trả lời câu hỏi trước đó. Nếu trợ lý trả lời lỗi, nhấn nút "Thử lại" trên tin nhắn báo lỗi để gửi lại đúng câu hỏi đó.

### Xem lịch sử chat với bot

1. Các câu hỏi và câu trả lời hiển thị dạng bong bóng chat trong khung, tự cuộn xuống tin mới nhất.

Lưu ý: Lịch sử chat chỉ được giữ trong phiên đang mở trang; tải lại trang sẽ mất lịch sử và bắt đầu lại từ lời chào của bot.

### Đóng khung chat trợ lý ảo

1. Nhấn nút "X" ở góc phải trên đầu khung chat, hoặc
2. Nhấn lại vào nút tròn nổi, hoặc
3. Nhấn phím Esc, hoặc
4. Nhấn ra ngoài vùng khung chat.

---

## 6. Cài đặt tài khoản

### Cập nhật thông tin cá nhân

Route: `/setting/infomation`

1. Vào mục "Thông tin cá nhân" ở thanh menu bên trái trang Cài đặt.
2. Nhấn nút "Thay đổi thông tin" để bật chế độ chỉnh sửa.
3. Nhấn "Đổi ảnh bìa" ở góc dưới bên phải ảnh bìa để chọn ảnh bìa mới từ máy.
4. Nhấn biểu tượng bút chì trên ảnh đại diện để chọn ảnh đại diện mới từ máy.
5. Nhập nội dung vào ô "Tiểu sử" để giới thiệu bản thân.
6. Nhập "Tên" và "Họ".
7. Chọn "Giới tính" trong danh sách sổ xuống (Nam / Nữ / Khác / Không muốn tiết lộ).
8. Nhấn ô "Ngày sinh" để mở lịch, chọn ngày sinh mong muốn.
9. Nhập "Địa chỉ".
10. Nhấn nút "Cập nhật" để lưu thay đổi.

Lưu ý: Ảnh bìa và ảnh đại diện được lưu ngay khi chọn ảnh (không cần nhấn "Cập nhật"). Riêng "Tên", "Họ" bắt buộc nhập, không được để trống. Phải chọn "Ngày sinh" trước khi nhấn "Cập nhật", nếu bỏ trống hệ thống báo lỗi và không lưu.

### Cài đặt quyền riêng tư

Route: `/setting/account-privacy`

1. Vào mục "Cài đặt riêng tư" ở thanh menu bên trái trang Cài đặt.
2. Bật/tắt công tắc "Tài khoản riêng tư" để chuyển đổi giữa công khai và riêng tư.
3. Bật/tắt công tắc "Bài đăng đã tương tác" để cho phép hoặc ẩn việc người khác xem các bài viết bạn đã tương tác trên trang cá nhân của bạn.

Lưu ý: Khi bật "Tài khoản riêng tư", chỉ người theo dõi bạn mới xem được bài đăng, hình ảnh, video của bạn.

### Đổi mật khẩu / Quản lý đăng nhập

Route: `/setting/account-login`

1. Vào mục "Thông tin đăng nhập" ở thanh menu bên trái trang Cài đặt để xem tên đăng nhập và email hiện tại (chỉ xem, không chỉnh sửa được ở đây).
2. Nhấn nút "Đổi mật khẩu" để mở hộp thoại đổi mật khẩu.
3. Nhập "Mật khẩu cũ".
4. Nhập "Mật khẩu mới".
5. Nhập lại mật khẩu mới vào ô "Nhập lại mật khẩu mới".
6. Nhấn biểu tượng con mắt ở từng ô để hiện/ẩn mật khẩu đang nhập.
7. Nhấn nút "Xác nhận thay đổi" để lưu mật khẩu mới, hoặc nhấn "Hủy bỏ" để đóng hộp thoại không lưu.
8. Nếu quên mật khẩu cũ, nhấn "Quên mật khẩu?" để chuyển sang luồng khôi phục mật khẩu.

Lưu ý: Mật khẩu mới phải từ 8-20 ký tự, bao gồm cả chữ và số. Mật khẩu nhập lại phải khớp với mật khẩu mới. Vì lý do bảo mật, mật khẩu hiện tại không hiển thị dạng thật trên màn hình.
