# Database

PostgreSQL + Drizzle ORM. Schema TypeScript nằm trong `src/db/`. Chạy Postgres bằng Docker khi phát triển.

## Quy tắc

- Mọi thay đổi schema phải đi qua migration (drizzle-kit); cấm sửa DB trực tiếp bằng tay.
- Truy vấn chỉ dùng Drizzle hoặc câu lệnh tham số hóa; cấm nối chuỗi SQL.
- Không commit file migration đã chỉnh tay mà không báo người dùng.
- Mỗi query gom vào hàm trong `features/<ten>/queries`; component không tự viết query.

## Bảng dự kiến (chưa chốt, xác nhận với người dùng trước khi tạo)

- `users`: tài khoản admin/editor, vai trò.
- `posts`: bài viết blog, có nội dung và tiêu đề theo `vi` / `en`, trạng thái, ngày xuất bản.
- `leads`: khách liên hệ/đăng ký demo (tên, email, điện thoại, nội dung, sản phẩm quan tâm, thời gian).
- `product_pages`: nội dung trang sản phẩm do admin sửa.

## Lệnh migration

Chưa chốt tên script. Đề xuất `pnpm db:generate`, `pnpm db:migrate`; hỏi người dùng rồi mới thêm vào `package.json` và cập nhật CLAUDE.md.

## Dữ liệu cá nhân

Bảng `leads` chứa thông tin cá nhân khách hàng: không ghi log nội dung, không trả ra route công khai, chỉ admin có quyền đọc.
