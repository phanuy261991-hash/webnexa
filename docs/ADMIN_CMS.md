# Admin CMS

Admin tự viết (không dùng Payload/Sanity/Strapi): Auth.js + Postgres + Drizzle + Tiptap.

## Phạm vi phiên bản đầu (đã chốt)

1. Bài viết blog song ngữ VI/EN: tạo, sửa, nháp, xuất bản, ảnh đại diện, danh mục, SEO từng bài.
2. Danh sách khách đăng ký demo/liên hệ (đọc dữ liệu từ bảng leads).
3. Nội dung trang sản phẩm: bố cục trang do dev cố định (hero, tính năng, FAQ, liên hệ...). Admin chỉ sửa chữ, ảnh và thứ tự mục trong các section có sẵn bằng form. Không làm page builder kéo thả. Danh sách section và trường của từng trang chưa chốt.
4. Nhiều vai trò: `admin` và `editor`.

## Vai trò

| Vai trò | Quyền |
|---|---|
| admin | Toàn quyền: quản lý người dùng, bài viết, nội dung sản phẩm, xem lead |
| editor | Tạo, sửa, xuất bản mọi bài blog. Không xem lead, không sửa nội dung trang sản phẩm, không quản lý người dùng |

## Quy tắc bắt buộc

- Mỗi route admin và Server Action phải gọi hàm kiểm tra phiên + vai trò ở server trước khi đọc/ghi.
- Dữ liệu Tiptap lưu dạng JSON; khi render phải sanitize, không dùng `dangerouslySetInnerHTML` với dữ liệu chưa xử lý.
- Bài viết và nội dung sản phẩm có trường riêng cho `vi` và `en`; xem [I18N.md](I18N.md).
- Mật khẩu băm bằng thuật toán chuẩn (argon2 hoặc bcrypt, chưa chốt); không lưu mật khẩu thô; giới hạn số lần đăng nhập sai.
- Upload ảnh: kiểm tra loại file và dung lượng ở server.

## Chưa chốt

- Cách tạo tài khoản đầu tiên (seed script hay trang cài đặt).
- Phương thức đăng nhập (email + mật khẩu, hay thêm OAuth).
- Trạng thái bài viết: tạm hiểu là `draft` / `published` vì editor được tự xuất bản; không có bước chờ duyệt. Xác nhận lại khi làm blog.
- Mỗi lần admin lưu hoặc xuất bản phải gọi revalidate đúng trang bị ảnh hưởng (xem [ARCHITECTURE.md](ARCHITECTURE.md)).
