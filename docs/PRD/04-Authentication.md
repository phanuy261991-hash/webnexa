# PRD 04: Đăng nhập và phân quyền

## Mục tiêu
Chỉ nhân sự được cấp tài khoản mới vào được trang quản trị, theo đúng vai trò.

## Người dùng
Nhân sự nội bộ: `admin`, `editor`. Khách công khai không có tài khoản.

## Yêu cầu chức năng (đã chốt)
- Dùng Auth.js; người dùng lưu trong Postgres (bảng `users`).
- Hai vai trò:
  - `admin`: toàn quyền.
  - `editor`: tạo, sửa, xuất bản mọi bài blog; không xem lead, không sửa nội dung sản phẩm, không quản lý người dùng.
- Mọi route và Server Action admin phải kiểm tra phiên + vai trò ở server (hàm `requireRole`); ẩn nút ở giao diện không đủ.
- Mật khẩu không lưu thô; giới hạn số lần đăng nhập sai.

## Chưa chốt
- Phương thức đăng nhập: email + mật khẩu hay thêm OAuth; thuật toán băm argon2/bcrypt (Q-05).
- Cách tạo tài khoản admin đầu tiên (Q-06).
- Tiền tố locale của `/admin` và admin có song ngữ không (Q-13).
- Quên mật khẩu / đặt lại mật khẩu: chưa quyết định.

## Ngoài phạm vi (v1)
Đăng ký tự do, đăng nhập cho khách, xác thực hai lớp (nếu cần, thêm sau).

## Tiêu chí hoàn thành
- Truy cập `/admin` khi chưa đăng nhập bị chuyển về trang đăng nhập.
- Editor gọi action của admin (ví dụ xem lead) bị từ chối ở server.
- Đăng nhập sai nhiều lần bị chặn.

Liên quan: [ADMIN_CMS.md](../ADMIN_CMS.md)
