# Quy ước dự án

1. Giữ nguyên hành vi và giao diện 3 màn hiện có (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`); màn mới thêm tab vào `.app-nav` và tiêu đề vào `TITLES`.
2. Danh sách phòng trong ô chọn phòng lấy từ `GET /api/rooms` và tự chọn phòng đầu tiên ngay khi tải xong, không hardcode phòng mẫu.
3. Màn `Lịch theo phòng` chỉ hiển thị lịch chưa hủy của đúng phòng đang chọn, sắp xếp tăng dần theo ngày rồi giờ bắt đầu.
4. Mỗi thẻ lịch ở màn `Lịch theo phòng` hiển thị tên cuộc họp (`title`), người đặt (`owner`), ngày và khung giờ (`startTime–endTime`).
5. Ngày hiển thị dạng `Thứ ..., DD/MM` và khung giờ dạng `HH:MM–HH:MM` dùng chung cách định dạng của `MyBookings.jsx`.
6. Màn `Lịch theo phòng` chỉ để xem: tuyệt đối không hiển thị nút đặt phòng, đổi giờ hay hủy lịch.
7. Khi phòng đang chọn chưa có lịch hoặc toàn bộ lịch đã hủy, hiển thị hộp `.empty-state` thông báo phòng chưa có lịch.
8. Tái sử dụng các class sẵn có trong `styles.css` (`.booking-list`, `.booking-card`, `.empty-state`, `.status-text`, `.error-text`), không thêm thư viện UI hay bảng màu mới.
9. Xử lý đủ 3 trạng thái khi tải dữ liệu: đang tải (`.status-text`), lỗi API (`.error-text`), và dữ liệu rỗng (`.empty-state`).
10. Sau khi sửa, chạy `npm run build` thành công và kiểm tra lại cả 4 màn trên trình duyệt.
