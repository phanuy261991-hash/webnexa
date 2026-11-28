# SEO

SEO là yêu cầu bắt buộc ngay từ thiết kế, code và nội dung, không phải bước làm thêm sau. Quyết định gốc: D-33 trong [DECISIONS.md](DECISIONS.md). Ngưỡng ở mục 3 và 4 là **mặc định theo thực hành phổ biến, chưa được người dùng duyệt** (Q-22).

## 1. Nền tảng đã có trong code

- `src/lib/seo.ts`: `buildMetadata()` cho mọi trang công khai (title, description, canonical, hreflang `vi`/`en`/`x-default`, Open Graph, Twitter, `noindex` khi cần). Trang không tự viết metadata rời rạc.
- `src/app/sitemap.ts`: danh sách trang kèm hreflang. Tạo trang mới thì thêm vào `staticPaths`; bài blog nối từ DB ở giai đoạn 4.
- `src/app/robots.ts`: chặn `/admin` và `/api`, trỏ tới sitemap.
- `src/components/seo/json-ld.tsx`: nhúng schema.org, đã escape `<`.
- `NEXT_PUBLIC_SITE_URL`: domain công khai, **bắt buộc** khi build production (dùng cho canonical, sitemap, Open Graph).
- Test e2e `tests/e2e/seo.spec.ts` kiểm tra: một `<h1>`, `lang`, title, description, canonical, hreflang, JSON-LD, robots.txt, sitemap.xml.

## 2. Quy tắc kỹ thuật cho code

- Nội dung chính phải có trong HTML render từ server (Server Component, ISR). Không đặt nội dung quan trọng chỉ hiện sau khi chạy JavaScript phía client.
- Mỗi trang đúng **một `<h1>`**; heading đi tuần tự (h1, h2, h3), không nhảy cấp; dùng thẻ ngữ nghĩa `header`, `nav`, `main`, `article`, `section`, `footer`.
- Mọi ảnh có `alt` mô tả nội dung (`alt=""` chỉ cho ảnh trang trí); dùng `next/image` có `width`/`height`.
- Liên kết có chữ mô tả nội dung đích; không dùng "xem thêm", "tại đây" trơ trọi.
- URL: chữ thường, gạch nối, **không dấu**, ngắn, ổn định (ví dụ `/vi/nexa-med`, `/vi/blog/phan-mem-quan-ly-phong-kham`). Đổi slug phải có redirect 301.
- Mỗi cặp ngôn ngữ trỏ hreflang qua lại; mỗi trang có canonical tự trỏ về chính nó; không trùng nội dung giữa `vi` và `en` mà thiếu hreflang.
- Trang không nên được lập chỉ mục (admin, trang cảm ơn sau khi gửi form, kết quả tìm kiếm nội bộ): đặt `noindex` và để trong robots.
- Trang không tồn tại trả đúng mã 404; không trả 200 cho trang lỗi.
- Dữ liệu có cấu trúc (JSON-LD): `Organization` và `WebSite` ở trang chủ; `SoftwareApplication` cho trang sản phẩm khi có dữ liệu thật; `BlogPosting` và `BreadcrumbList` cho bài blog. Chỉ khai báo thông tin có thật trên trang.
- Tốc độ là yếu tố xếp hạng: tuân thủ [PERFORMANCE.md](PERFORMANCE.md).

## 3. Quy tắc viết nội dung (text SEO)

Áp dụng cho trang landing và bài viết.

- **Một trang một chủ đề**, một từ khóa chính và vài từ khóa phụ. Không để hai trang cạnh tranh cùng từ khóa.
- Title: 30 đến 60 ký tự, từ khóa chính đứng gần đầu, mỗi trang một title riêng. Có thể ghi thương hiệu ở cuối.
- Meta description: 70 đến 160 ký tự, mô tả đúng nội dung, có từ khóa chính và lời kêu gọi hành động ngắn, mỗi trang một mô tả riêng.
- H1: một câu rõ nghĩa, chứa từ khóa chính, khác title ở cách diễn đạt nhưng cùng ý.
- Đoạn mở đầu (100 từ đầu) nêu rõ chủ đề và có từ khóa chính.
- H2, H3 chia ý rõ ràng, dùng từ khóa phụ một cách tự nhiên. **Không nhồi nhét từ khóa**; viết cho người đọc trước.
- Câu ngắn, đoạn ngắn, danh sách khi liệt kê. Viết có dấu đầy đủ cho tiếng Việt.
- Bản `en` viết cho người đọc tiếng Anh, không dịch máy thô; từ khóa tiếng Anh nghiên cứu riêng, không dịch từng chữ từ từ khóa tiếng Việt.
- Liên kết nội bộ: mỗi bài/landing page liên kết tới ít nhất 1 đến 2 trang liên quan (sản phẩm, bài khác, trang liên hệ). Liên kết ngoài mở khi cần và dùng `rel` phù hợp.
- Nội dung đủ sâu so với chủ đề; không tạo trang mỏng chỉ để chứa từ khóa.
- Landing page: mỗi trang có một lời kêu gọi hành động chính (đăng ký demo/liên hệ) lặp lại có chủ đích, kèm bằng chứng cụ thể (ảnh chụp màn hình sản phẩm, tính năng thật).

## 4. Công cụ bảo đảm chuẩn SEO cho blog và bài viết

### 4.1 Bộ kiểm tra SEO trong trình soạn thảo (bắt buộc, làm ở giai đoạn 4)

- Một **hàm thuần** `analyzeSeo(post)` trong `src/features/blog/seo/`, dùng chung cho client (hiển thị bảng kiểm khi soạn) và server (chặn xuất bản). Mọi ngưỡng đặt tập trung trong một file `seo-rules` để chỉnh một chỗ.
- Hiển thị điểm 0 đến 100 và danh sách mục đạt/chưa đạt theo thời gian thực; mỗi lỗi có gợi ý sửa.
- **Mục bắt buộc (critical): chưa đạt thì không cho xuất bản**, kiểm lại ở server khi bấm xuất bản.
- **Mục khuyến nghị (warning): chỉ cảnh báo**, cho phép xuất bản.
- Mỗi ngôn ngữ của bài được kiểm riêng; ngôn ngữ nào xuất bản thì ngôn ngữ đó phải đạt.

| Mức | Mục kiểm tra |
|---|---|
| Bắt buộc | Có từ khóa chính được khai báo |
| Bắt buộc | Title 30 đến 60 ký tự và chứa từ khóa chính |
| Bắt buộc | Meta description 70 đến 160 ký tự và chứa từ khóa chính |
| Bắt buộc | Slug hợp lệ: chữ thường, gạch nối, không dấu, tối đa 75 ký tự, chứa từ khóa chính |
| Bắt buộc | Thân bài không có H1 (H1 là tiêu đề bài); heading không nhảy cấp |
| Bắt buộc | Mọi ảnh trong bài có `alt` |
| Bắt buộc | Có ảnh đại diện (dùng cho Open Graph) |
| Bắt buộc | Từ khóa chính có trong đoạn mở đầu |
| Bắt buộc | Thuộc một danh mục |
| Khuyến nghị | Độ dài nội dung đạt ngưỡng tối thiểu (đề xuất 600 từ, tùy loại bài) |
| Khuyến nghị | Có ít nhất 1 liên kết nội bộ |
| Khuyến nghị | Không có liên kết với chữ chung chung ("xem thêm", "tại đây") |
| Khuyến nghị | Câu và đoạn không quá dài |
| Khuyến nghị | Từ khóa không bị lặp quá dày |
| Khuyến nghị | Có từ khóa phụ trong ít nhất một H2 |
| Khuyến nghị | Dung lượng ảnh không vượt ngưỡng |

### 4.2 Kiểm tra tự động

- Vitest: test cho `analyzeSeo` và `buildMetadata` (đã có test cho `seo.ts`).
- Playwright e2e: kiểm tra metadata, canonical, hreflang, một `<h1>`, robots, sitemap, JSON-LD cho các trang chính (đã có cho trang chủ).
- Lighthouse CI trên các trang chính, ngưỡng SEO, Accessibility và Performance (xem [PERFORMANCE.md](PERFORMANCE.md)); làm ở giai đoạn 1 và 7.

### 4.3 Sau khi triển khai

- Đăng ký Google Search Console và Bing Webmaster Tools, gửi sitemap; kiểm tra JSON-LD bằng công cụ Rich Results Test (Q-22).

## 5. Checklist khi thêm hoặc sửa một trang công khai

- [ ] Dùng `buildMetadata()`, title và description riêng, đúng độ dài.
- [ ] Một `<h1>`, heading tuần tự, ảnh có `alt`, liên kết có chữ mô tả.
- [ ] Từ khóa chính nằm trong title, description, H1, đoạn mở đầu, URL.
- [ ] Đã thêm vào `sitemap.ts`; hreflang `vi`/`en`/`x-default` đúng.
- [ ] JSON-LD đúng loại và chỉ chứa thông tin có thật.
- [ ] Có liên kết nội bộ tới trang liên quan.
- [ ] Đạt ngưỡng hiệu suất ([PERFORMANCE.md](PERFORMANCE.md)).
- [ ] Test e2e SEO cho trang mới đã được thêm.

## 6. Chưa chốt (Q-22)

- Domain chính thức; từ khóa mục tiêu cho từng trang (chính, phụ, tiếng Việt và tiếng Anh). Khi có, lập bảng "bản đồ từ khóa" (trang, từ khóa chính, từ khóa phụ, ý định tìm kiếm) và đưa vào file này.
- Duyệt các ngưỡng ở mục 3 và 4 (độ dài title, description, bài viết).
- Có dùng Google Search Console, Bing Webmaster, công cụ phân tích nào.
