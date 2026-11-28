# PRD 06: Admin quản lý lead và người dùng

## Mục tiêu
Cho admin xem khách đăng ký demo/liên hệ và quản lý tài khoản nhân sự.

## Người dùng
Chỉ `admin`. `editor` không truy cập các màn hình này.

## Yêu cầu chức năng (đã chốt)
- Danh sách lead đọc từ bảng `leads` (kèm thời gian, sản phẩm quan tâm).
- Quản lý tài khoản: tạo, vô hiệu hóa, đổi vai trò admin/editor.
- Dữ liệu lead là dữ liệu cá nhân: chỉ admin đọc, không ghi log nội dung, không trả ra route công khai.
- Mọi action kiểm quyền `admin` ở server.

## Chưa chốt
- Lọc, tìm kiếm, phân trang, xuất CSV lead.
- Trạng thái xử lý lead (mới, đã liên hệ...): chưa quyết định có làm không.
- Xóa lead và thời gian lưu trữ dữ liệu cá nhân.
- Cách mời/đặt mật khẩu cho tài khoản mới (liên quan Q-05, Q-06).

## Ngoài phạm vi (v1)
Gán lead cho nhân viên, ghi chú chăm sóc, báo cáo.

## Tiêu chí hoàn thành
- Admin xem được lead; editor gọi trực tiếp action bị từ chối.
- Đổi vai trò có hiệu lực ngay ở lần kiểm quyền kế tiếp.

Liên quan: [DATABASE.md](../DATABASE.md), [PRD 03](03-Contact-Leads.md), [PRD 04](04-Authentication.md)
