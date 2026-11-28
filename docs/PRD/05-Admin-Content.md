# PRD 05: Admin quản lý nội dung (blog + trang sản phẩm)

## Mục tiêu
Cho nhân sự không biết code đăng bài và sửa nội dung trang sản phẩm mà không cần sửa mã nguồn.

## Người dùng
- `admin`: blog và nội dung sản phẩm.
- `editor`: chỉ blog.

## Yêu cầu chức năng: Blog (đã chốt)
- Danh sách bài, tạo, sửa, xóa, lưu nháp, xuất bản.
- Trạng thái tạm hiểu là `draft` / `published` (editor tự xuất bản, không có bước chờ duyệt).
- Nội dung song ngữ VI/EN; soạn bằng editor Tiptap, lưu dạng JSON.
- Ảnh đại diện, danh mục, SEO từng bài.
- Upload ảnh: kiểm tra loại file và dung lượng ở server.
- Mỗi lần lưu/xuất bản gọi revalidate đúng trang bị ảnh hưởng.

## Yêu cầu chức năng: Nội dung trang sản phẩm (đã chốt)
- Bố cục trang do dev cố định theo section (hero, tính năng, FAQ, liên hệ...).
- Admin chỉ sửa chữ, ảnh, thứ tự mục trong section có sẵn qua form.
- Không làm page builder kéo thả.
- Chỉ `admin` được sửa; lưu xong gọi revalidate trang sản phẩm (vi và en).

## Chưa chốt
- Nơi lưu ảnh: ổ đĩa VPS hay object storage; giới hạn dung lượng/loại file (Q-07).
- Danh sách section và trường sửa được của từng trang sản phẩm (Q-10).
- Danh mục/thẻ blog: dùng bảng riêng hay trường đơn giản.
- Lịch sử chỉnh sửa/khôi phục phiên bản: chưa quyết định.

## Ngoài phạm vi (v1)
Page builder, quy trình duyệt nhiều bước, lên lịch đăng bài.

## Tiêu chí hoàn thành
- Editor đăng được bài song ngữ; công khai thấy bài sau khi xuất bản mà không build lại.
- Editor không vào được màn hình sửa trang sản phẩm.
- Sửa section sản phẩm hiển thị đúng ở cả `vi` và `en`.

Liên quan: [ADMIN_CMS.md](../ADMIN_CMS.md), [I18N.md](../I18N.md), [PRD 04](04-Authentication.md)
