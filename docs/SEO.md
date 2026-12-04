# SEO

Viết cho dự án Astro tĩnh nexamed.vn. Cập nhật 2026-12-04.

Mục tiêu: Google đọc được toàn bộ nội dung từ HTML, mỗi trang có đúng một URL chuẩn, và trang bài viết đủ dữ liệu để hiện đẹp trên kết quả tìm kiếm.

## 1. Nền đã có trong code

| Thứ | Ở đâu | Ghi chú |
|---|---|---|
| Thẻ head dùng chung | `src/components/Seo.astro` | title, description, canonical, Open Graph, Twitter, JSON-LD |
| Chuẩn hoá đường dẫn | `cleanPath()` trong `Seo.astro` | bỏ `.html` khỏi canonical — xem mục 3 |
| Sitemap | `@astrojs/sitemap` trong `astro.config.mjs` | tự sinh, có `lastmod`, loại trừ trang 404 |
| robots.txt | `src/pages/robots.txt.ts` | sinh lúc build: bản thật cho phép và trỏ sitemap; bản xem thử chặn hết |
| RSS | `src/pages/rss.xml.ts` | nguồn cấp cho blog |
| Trang 404 | `src/pages/404.astro` | có `noindex`, dẫn về các phần chính |
| Schema bài viết | `src/content.config.ts` | thiếu trường SEO thì **build dừng** |
| Tài liệu cho AI | `public/nexamed-full.txt` | dùng cho khối Hỏi AI |

## 2. Quy tắc khi viết code

- **Mọi trang đi qua `BaseLayout`.** Không tự viết thẻ `<head>` trong trang.
- Nội dung chính phải nằm sẵn trong HTML. Astro mặc định không gửi JavaScript, giữ nguyên như vậy.
- Mỗi trang **đúng một `<h1>`**. Heading đi tuần tự, không nhảy từ h2 sang h4.
- Mọi ảnh có `alt` tiếng Việt mô tả nội dung, kèm `width` và `height` để không gây xô lệch bố cục. Ảnh trang trí dùng `alt=""`.
- Liên kết có chữ mô tả đích đến. Không dùng "xem thêm" hay "tại đây" trơ trọi.
- Trang không nên lập chỉ mục: truyền `noindex` cho `BaseLayout` **và** thêm vào `filter` trong `astro.config.mjs`.
- Thêm liên kết nội bộ từ trang chủ hoặc menu tới trang mới, nếu không Google khó tìm thấy.

## 2b. Bản xem thử và bản thật (D-55)

Cùng một mã nguồn build ra hai bản, chọn bằng biến môi trường:

| | Bản thật | Bản xem thử |
|---|---|---|
| `SITE_URL` | `https://nexamed.vn` (mặc định) | `https://phanuy261991-hash.github.io` |
| `BASE_PATH` | `/` (mặc định) | `/webnexa` |
| `PUBLIC_NOINDEX` | không đặt | `true` → thẻ `noindex` và robots chặn |

Liên kết nội bộ phải qua `withBase()`. Sau khi sửa liên kết, build cả hai chế độ và kiểm không còn `href="/..."` thiếu `/webnexa` ở bản xem thử, và bản thật không đổi.

## 3. Đường dẫn — chỗ dễ sai nhất

Cấu hình hiện tại:

```js
trailingSlash: "never",
build: { format: "file" },
```

Astro sinh file `blog.html`, nhưng URL công khai là `/blog`. Hosting tĩnh (Cloudflare Pages, Netlify) tự phục vụ `blog.html` khi có yêu cầu `/blog`.

**Hệ quả phải biết:** bên trong trang, `Astro.url.pathname` trả về `/blog.html`, không phải `/blog`. Nếu đưa thẳng vào canonical thì canonical lệch khỏi sitemap và liên kết nội bộ, Google thấy hai URL cho cùng nội dung. `Seo.astro` đã chuẩn hoá bằng `cleanPath()`, **đừng bỏ hàm đó**.

Quy tắc đặt đường dẫn:

- Chữ thường, gạch nối, **không dấu**: `/blog/ho-so-benh-an-dien-tu-phong-kham-nho`
- Ngắn và mô tả đúng nội dung, chứa từ khóa chính
- Không có đuôi `.html` trong liên kết
- **Không đổi slug sau khi trang đã lên mạng.** Nếu buộc phải đổi, làm chuyển hướng 301 ở hosting.

## 4. Viết bài chuẩn SEO

Schema trong `src/content.config.ts` ép các trường sau, sai là build lỗi:

| Trường | Ràng buộc | Vì sao |
|---|---|---|
| `title` | 10–90 ký tự | Google cắt tiêu đề quá dài |
| `description` | 70–170 ký tự | Dùng cho thẻ meta và đoạn mô tả |
| `category` | Một trong bốn giá trị cố định | Nhóm bài, tạo liên kết nội bộ |
| `keyword` | Tối thiểu 3 ký tự | Từ khóa chính của bài |
| `pubDate` | Ngày | Dùng cho `datePublished` và sitemap |

Khi viết nội dung:

- Một bài một chủ đề, một từ khóa chính. Không để hai bài tranh cùng từ khóa.
- Từ khóa chính xuất hiện trong tiêu đề, mô tả, đoạn mở đầu và slug — tự nhiên, **không nhồi nhét**.
- Dùng `##` và `###` chia ý. Không dùng `#` trong thân bài vì `<h1>` đã là tiêu đề bài.
- Mỗi bài có ít nhất một liên kết nội bộ tới trang chủ hoặc bài khác.
- Viết có dấu đầy đủ, câu ngắn, đoạn ngắn.
- Đặt `draft: true` cho bài chưa xong; bài nháp không lên bản build thật.

## 5. Dữ liệu có cấu trúc

| Trang | Loại |
|---|---|
| Trang chủ | `SoftwareApplication` (có giá, khu vực phục vụ) + `FAQPage` |
| Trang bài viết | `BlogPosting` + `BreadcrumbList` |
| Trang danh sách blog | `Blog` kèm danh sách bài |
| Trang khác | `SoftwareApplication` mặc định |

Chỉ khai thông tin **có thật trên trang**. Khai sai có thể bị Google phạt.

## 6. Kiểm tra sau mỗi lần build — bắt buộc

Code nhìn đúng không có nghĩa HTML sinh ra đúng. Lỗi canonical nêu ở mục 3 chỉ lộ ra khi đọc file trong `dist/`.

```bash
pnpm build
```

Rồi kiểm ít nhất:

- [ ] `canonical` và `og:url` của vài trang khác nhau **khớp nhau** và **khớp URL trong `dist/sitemap-0.xml`**
- [ ] Không có `.html` trong canonical
- [ ] Mỗi trang đúng một `<h1>`, heading không nhảy cấp
- [ ] `dist/404.html` tồn tại và có `noindex`
- [ ] Trang 404 không nằm trong sitemap
- [ ] `sitemap-0.xml` có `lastmod` và đủ số trang
- [ ] `robots.txt` trỏ đúng tên miền

## 7. Sau khi lên tên miền thật

- Đăng ký Google Search Console, xác minh tên miền, gửi `https://nexamed.vn/sitemap-index.xml`
- Kiểm dữ liệu có cấu trúc bằng Rich Results Test của Google
- Chạy Lighthouse mobile, mục tiêu Performance và SEO ≥ 90
- Nếu đổi đường dẫn nào, khai chuyển hướng 301 tại hosting
