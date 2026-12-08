# TASK: Danh sách công việc

Trạng thái: `[ ]` chưa làm, `[~]` đang làm, `[x]` xong, `[!]` bị chặn (ghi lý do). Cập nhật cuối mỗi phiên.

> Dự án đổi hướng ngày 2026-12-04 (D-50 đến D-54): từ website NEXA Solution bằng Next.js sang website NEXA Med bằng Astro. Các task của dự án cũ nằm trong lịch sử git, nhánh `chore/init-nextjs`.

## Giai đoạn 1: Nền dự án Astro
- [x] T-201 Chốt hướng: Astro, trang tĩnh, chỉ tiếng Việt, bỏ admin (D-50 đến D-54)
- [x] T-202 Dọn Next.js, cài Astro 7.4.14 + Tailwind 4 + sitemap; TypeScript giữ ~6.0.3
- [x] T-203 Bộ token theo brief, phông Be Vietnam Pro, CSS ba tầng trong `src/styles/`
- [x] T-204 `BaseLayout`, `Seo`, `Nav`, `Footer`
- [x] T-205 ESLint + Prettier cho Astro, Husky và commitlint giữ từ dự án cũ

## Giai đoạn 2: Trang chủ
- [x] T-211 Dựng 16 section theo mockup đã duyệt
- [x] T-212 Accordion FAQ bằng `<details>`, không cần JavaScript
- [x] T-213 Khối Hỏi AI: bốn nút dịch vụ AI và nút chép câu hỏi có lối dự phòng
- [x] T-214 `public/nexamed-full.txt` cho AI đọc
- [ ] T-215 Thay sáu khung giữ chỗ bằng ảnh chụp màn hình thật, dùng `astro:assets`
- [ ] T-216 Tạo `public/og-default.png` cho thẻ chia sẻ mạng xã hội

## Giai đoạn 3: Blog
- [x] T-221 Content collection với schema Zod bắt buộc đủ trường SEO
- [x] T-222 Trang danh sách, trang bài viết, bài liên quan
- [x] T-223 RSS, JSON-LD `BlogPosting` và `BreadcrumbList`
- [x] T-224 Ba bài mẫu
- [x] T-225 Khối ba bài mới nhất trên trang chủ

## Giai đoạn 4: SEO và hiệu suất
- [x] T-231 Sitemap tự sinh, robots.txt, canonical, Open Graph
- [x] T-232 JSON-LD `SoftwareApplication` và `FAQPage` ở trang chủ
- [x] T-233 Kiểm responsive bằng ảnh chụp thật ở 390px, 768px, 1440px
- [x] T-235 Sửa canonical có `.html` bằng `cleanPath()`; thêm trang 404 `noindex`; thêm `lastmod` vào sitemap
- [x] T-236 Viết lại `SEO.md` kèm checklist kiểm HTML build
- [x] T-234 Chạy Lighthouse: Performance 100, SEO 100 (2026-12-04); chạy lại khi có ảnh thật
- [x] T-237 Kiểm 11 cỡ màn hình 320–1920px, sửa vùng bấm < 44px

## Giai đoạn 5: Trước khi lên mạng
- [!] T-241 Điền trích dẫn phòng khám pilot — **chờ người dùng cung cấp**
- [!] T-242 Điền bảng giá thật — **chờ người dùng cung cấp**
- [!] T-243 Điền pháp nhân, mã số thuế, địa chỉ, email — **chờ người dùng cung cấp**
- [~] T-244 Chốt nơi deploy và tên miền: bản xem thử GitHub Pages đã cấu hình (D-55), chờ push `main` và bật Source = GitHub Actions; bản thật trên nexamed.vn chưa chốt (N-09)
- [ ] T-245 Ba trang phụ: Tính năng, Bảng giá, Liên hệ (brief nói làm sau)

## Giai đoạn 6: Trang tính năng (landing page từng chức năng)
- [x] T-251 Chốt phạm vi: 3 trang thử, `/tinh-nang/<tên>`, menu bấm vào trang tổng hợp
- [x] T-252 Dựng mockup: trang tổng hợp, landing Kho thuốc, bản điện thoại
- [x] T-253 Người dùng duyệt mockup trang tính năng (2026-12-04); tạm chưa code
- [x] T-254 Code trang tổng hợp `/tinh-nang` và khuôn landing dùng chung
- [x] T-255 Ba trang: kho-thuoc, kham-benh, dat-lich-tiep-nhan (nội dung từ `nexamed-full.txt`)
- [x] T-256 Cập nhật menu, sitemap, JSON-LD FAQ cho từng trang
- [ ] T-260 Thay khung giữ chỗ bằng ảnh chụp màn hình thật (mỗi trang tính năng khoảng 4 ảnh) — **chờ ảnh**
- [ ] T-261 Soạn các trang Cận lâm sàng, Kê đơn và điều trị, Thu ngân và sổ quỹ (cùng khuôn)
- [x] T-262 Lighthouse mobile đã đo cho `/tinh-nang`, ba trang con và `/ve-chung-toi` (đều ≥99)
- [x] T-257 Dựng mockup trang Về chúng tôi (máy tính + 390px)
- [x] T-258 Người dùng duyệt mockup Về chúng tôi (2026-12-04)
- [x] T-259 Code `/ve-chung-toi`, bỏ `About` khỏi trang chủ, đổi menu
- [!] T-263 Điền số liệu, mốc lịch sử, câu chữ sứ mệnh/tầm nhìn, giờ hỗ trợ thật cho `/ve-chung-toi` — **chờ người dùng cung cấp**
- [x] T-264 Dựng mockup Blog nền tối (danh sách, bài viết, 390px)
- [x] T-265 Người dùng duyệt mockup Blog (2026-12-05)
- [x] T-266 Code Blog nền tối (`navOnDark`, đầu trang tối, thẻ bài, khung kêu gọi cuối bài)
- [x] T-267 Dựng mockup xem lại màu (3 hướng A/B/C), người dùng chọn B rồi thấy quá sáng, chốt mức giữa `--color-band` (2026-12-05)
- [x] T-268 Code đổi màu (D-57): token `--color-band`, Lighthouse accessibility 100 ở 4 trang
- [x] T-269 Người dùng duyệt đổi màu và gộp PR #2 (2026-12-05)
- [x] T-270 Trang chủ chỉ còn Hero và Chân trang nền đậm (D-58)
- [x] T-271 Dựng mockup khối Dùng thử (A/B/C), người dùng chọn A (2026-12-07)
- [x] T-272 Code khối Dùng thử theo mockup A
- [x] T-273 Phân nhóm NEXA Core và nhóm mở rộng từ source NEXAMed, ghi `docs/PRICING.md` (2026-12-07)
- [x] T-274 Dựng mockup trang bảng giá, người dùng duyệt (2026-12-07)
- [x] T-275 Code trang `/bang-gia`: component, trang, gỡ `Pricing.astro` khỏi trang chủ, đổi 5 liên kết `/#gia`, sửa mục 9 `nexamed-full.txt` (2026-12-08)
- [x] T-276 Đo Lighthouse mobile cho `/bang-gia`: 99–100 / 100 / 100 / 100 (2026-12-08)
- [x] T-278 Gỡ `offers` khỏi JSON-LD trang chủ (2026-12-08)
- [x] T-279 Mockup dải con số trang chủ (A–F), người dùng chọn F (2026-12-08)
- [x] T-280 Code `KeyNumbers.astro` + số chạy + hỗ trợ 24/7 ở TrialCta, AboutContact, nexamed-full.txt (2026-12-08)
- [x] T-277 Chân trang: liên kết cao 18px, dưới 44px — người dùng đồng ý, đã sửa còn tối thiểu 44px (2026-12-08)
- [x] T-282 Viết sáu trang tính năng còn thiếu, bỏ `Upcoming` (2026-12-08)
- [x] T-283 Đổi hàng "5 bước" ở dải số trang chủ thành "15 danh mục dùng chung" (2026-12-08)
- [x] T-284 Xoá mọi chỗ hiện số phiên bản, thêm D-60 (2026-12-08)
- [x] T-285 Điền link fanpage; icon Zalo và Facebook ở chân trang (C) và nút nổi (D) (2026-12-08)
- [x] T-281 Đổi hình thức bán thành "Mua bản quyền sử dụng" ở trang chủ, `/bang-gia`, `nexamed-full.txt`, `PRICING.md` (2026-12-08)
