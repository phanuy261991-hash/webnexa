# Open Questions

Các mục chưa chốt. Agent không tự chọn: phải hỏi người dùng (nên hỏi dạng trắc nghiệm kèm giải thích ưu/nhược). Khi chốt: ghi vào [DECISIONS.md](DECISIONS.md), xóa mục khỏi đây, cập nhật docs liên quan, thêm dòng vào CHANGELOG.md.

Mức ưu tiên: P1 = cần chốt trước khi viết code; P2 = trước khi làm feature liên quan; P3 = có thể để sau.

## P1: cần chốt trước khi khởi tạo dự án

| # | Mục | Ghi chú |
|---|---|---|
| Q-01 | Version thật của Next.js, Tailwind, Drizzle, Auth.js, next-intl, Tiptap, Node.js | Chính sách đã chốt (D-21): bản stable mới nhất lúc khởi tạo. Còn lại: tra npm registry khi khởi tạo, kiểm tra tương thích, ghi version thật vào CLAUDE.md |

## P2: trước khi làm feature liên quan

| # | Mục | Feature |
|---|---|---|
| Q-05 | Đăng nhập: email + mật khẩu hay thêm OAuth; thuật toán băm (argon2/bcrypt); Auth.js bản `next-auth` 4.24.15 (stable) hay v5 (beta 5.0.0-beta.32) | auth |
| Q-06 | Cách tạo tài khoản admin đầu tiên (seed script hay trang cài đặt) | auth |
| Q-07 | Nơi lưu ảnh upload: ổ đĩa VPS hay object storage; giới hạn dung lượng/loại file | blog, products |
| Q-08 | Hành vi khi bài blog chỉ có một ngôn ngữ (ẩn, hiện bản còn lại, hay bắt buộc đủ hai) | blog, i18n |
| Q-09 | Slug bài viết dùng chung hay riêng từng ngôn ngữ | blog, i18n |
| Q-10 | Danh sách section và trường sửa được của từng trang sản phẩm | products |
| Q-11 | Chống spam form: honeypot hay Cloudflare Turnstile; giới hạn tần suất bao nhiêu | leads |
| Q-12 | Gửi email bằng Resend hay SMTP riêng; địa chỉ nhận thông báo lead | leads |
| Q-13 | Route `/admin` có tiền tố locale không; giao diện admin có song ngữ không | admin |
| Q-14 | Thời gian revalidate dự phòng của ISR (giây) | render |
| Q-15 | Thông tin thương hiệu: logo, bảng màu (không dùng xám, D-31), font, bán kính góc, domain chính thức. `tokens.css` đang dùng giá trị TẠM | giao diện |
| Q-16 | Nội dung chính: thông điệp, tính năng NEXA Med, thông tin liên hệ công ty | nội dung |
| Q-32 | Trang chủ nghiêng về giới thiệu công ty hay về giải pháp? Đề xuất: nghiêng giải pháp, có khối giới thiệu công ty ngắn dẫn sang trang riêng. Chốt khi duyệt mockup | nội dung |
| Q-33 | **File logo**: cần file gốc (SVG hoặc PNG nền trong suốt) đặt vào `public/`. Hiện mockup dùng chữ thay logo vì không được tự vẽ lại logo | giao diện |
| Q-34 | Logo dùng teal sáng hơn (khoảng `#2DAD8C`) so với Clinical Teal `#0E7C66` trong design system. Cần xác nhận: dùng màu nào làm accent chính trên web, hay cả hai với vai trò khác nhau | giao diện |
| Q-35 | Nhận diện riêng cho NEXA Solution (logo, màu). Hiện dùng tạm của NEXA Med (D-45) | giao diện |
| Q-22 | SEO: từ khóa mục tiêu từng trang (chính, phụ, tiếng Việt và tiếng Anh); duyệt ngưỡng bộ kiểm tra SEO (SEO.md); dùng Google Search Console/Bing Webmaster hay không | seo |
| Q-23 | Thêm công cụ quét secret trước commit (secretlint hoặc gitleaks) hay không; nơi lưu env production | bảo mật |
| Q-24 | Danh mục bài viết: 1 cấp hay nhiều cấp; 1 bài thuộc 1 hay nhiều danh mục; tên và slug danh mục song ngữ; URL bài (`/blog/<danh-mục>/<bài>` hay `/blog/<bài>` kèm trang danh mục riêng) | blog |
| Q-25 | Landing page: cấu trúc section từng trang (trang chủ, NEXA Med, liên hệ); danh sách hiệu ứng được duyệt (PERFORMANCE.md); đã có ảnh chụp màn hình sản phẩm chưa | giao diện, nội dung |
| Q-26 | Đường dẫn `/`: tự chuyển theo ngôn ngữ trình duyệt (đang bật mặc định của next-intl) hay luôn về `/vi` | i18n |
| Q-27 | Trang sản phẩm có công khai bảng giá không; có làm trang riêng cho Tính năng và Chi phí (như trang tham khảo) hay gộp trong một trang | sản phẩm |
| Q-28 | Kênh liên hệ thật: hotline, Zalo OA, email, địa chỉ, giờ làm việc; có dùng thanh liên hệ nổi không | liên hệ |
| Q-29 | Có số liệu thật (số phòng khám, người dùng), logo và nhận xét khách hàng được phép đăng không; nếu chưa có thì bỏ các section đó | nội dung |

## P3: có thể để sau

| # | Mục |
|---|---|
| Q-17 | Nhà cung cấp VPS, cấu hình Docker/Nginx, SSL. Người dùng còn phân vân VPS hay hosting thường (khuyến nghị VPS, D-08 giữ nguyên). Chạy chung NEXA Med trên 1 VPS: được ở giai đoạn đầu, nên tách khi có dữ liệu bệnh nhân thật; cần biết công nghệ NEXA Med |
| Q-18 | CI/CD (GitHub Actions hay thủ công) |
| Q-19 | Chiến lược backup Postgres và lịch backup |
| Q-20 | Analytics (Google Analytics, Plausible hay không dùng) và banner cookie |
| Q-21b | Bật bảo vệ nhánh `main` trên GitHub (yêu cầu pull request, chặn force-push) — cần người dùng làm trong phần Settings của repo |

## Đã chốt trong phiên 1 (xem DECISIONS.md)

Cách render (ISR), quyền editor, mức sửa nội dung sản phẩm, ESLint + Prettier, trạng thái bài viết `draft`/`published`, chính sách version (D-21), Vitest + Playwright (D-22), quy ước đặt tên + comment tiếng Việt (D-23), `git init` (D-24), script DB (D-26), GitHub + quy trình nhánh (D-27), remote repo (D-39).
