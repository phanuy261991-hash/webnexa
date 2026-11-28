# PRD 02: Blog (phía công khai)

## Mục tiêu
Hiển thị bài viết/tin tức song ngữ đã xuất bản. Việc soạn bài nằm ở [PRD 05](05-Admin-Content.md).

## Yêu cầu chức năng (đã chốt)
- Route: `/[locale]/blog` (danh sách) và `/[locale]/blog/[slug]` (chi tiết).
- Chỉ hiển thị bài có trạng thái `published`.
- Nội dung do Tiptap tạo ra phải sanitize trước khi render.
- Mỗi bài có SEO riêng (title, description, ảnh đại diện) và hreflang.
- Bài viết phân theo danh mục; có trang danh mục riêng (danh sách bài, title/description/canonical riêng, phân trang). Mô hình danh mục và URL chưa chốt (Q-24).
- Dữ liệu có cấu trúc: `BlogPosting` cho bài, `BreadcrumbList` cho điều hướng; bài xuất hiện trong sitemap kèm hreflang.
- Bài xuất bản đều đã qua bộ kiểm tra SEO bắt buộc ([SEO.md](../SEO.md), [PRD 05](05-Admin-Content.md)).
- ISR: khi admin lưu/xuất bản, gọi revalidate trang bài, danh sách blog (cả `vi` và `en`).

## Chưa chốt
- Hành vi khi bài chỉ có một ngôn ngữ: ẩn, hiện bản còn lại, hay bắt buộc đủ hai (Q-08).
- Slug dùng chung hay riêng từng ngôn ngữ (Q-09).
- Danh mục, thẻ, tìm kiếm, phân trang: phạm vi chưa chốt.

## Ngoài phạm vi (v1)
Bình luận, đăng ký nhận tin, nội dung dành riêng cho thành viên.

## Tiêu chí hoàn thành
- Bài `draft` không truy cập được từ công khai.
- Sửa bài trong admin thì trang công khai cập nhật mà không cần build lại.
- HTML của bài đã được sanitize.

Liên quan: [ADMIN_CMS.md](../ADMIN_CMS.md), [I18N.md](../I18N.md)
