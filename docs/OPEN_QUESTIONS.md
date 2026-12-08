# Open Questions

Cập nhật 2026-12-04 cho dự án website NEXA Med (Astro).

Các mục chưa chốt. Agent **không tự chọn**, phải hỏi người dùng (nên hỏi dạng trắc nghiệm kèm giải thích ưu và nhược). Khi chốt: ghi vào [DECISIONS.md](DECISIONS.md), xóa mục khỏi đây, cập nhật tài liệu liên quan, thêm dòng vào [CHANGELOG.md](CHANGELOG.md).

> Các câu hỏi của dự án website NEXA Solution cũ nằm trong lịch sử git, nhánh `chore/init-nextjs`.

Mức ưu tiên: **P1** cần có trước khi đưa trang lên mạng · **P2** trước khi làm phần liên quan · **P3** để sau.

## P1 — chặn việc đưa trang lên mạng

| # | Mục | Sửa ở đâu khi có |
|---|---|---|
| N-01 | **Trích dẫn phòng khám pilot**: tên phòng khám, địa điểm, tên và chức danh người phát biểu, nội dung trích dẫn, thời điểm bắt đầu dùng. Cần sự đồng ý của phòng khám | `src/components/home/Testimonial.astro`, đặt `isPlaceholder: false` |
| N-02 | **Bảng giá thật** cho ba gói (D-59): giá gói Phòng mạch (**chưa có**), giá gói Phòng khám (hiện 25.000.000 đ là số giả định), giá các mục bật thêm, phí duy trì năm thứ hai. Gói Chuỗi người dùng chọn để dạng liên hệ nên không cần số | `src/data/pricing.ts`, đặt `PRICING_IS_PLACEHOLDER = false`; sửa mục 9 `public/nexamed-full.txt` cho khớp |
| N-03 | **Pháp nhân**: tên công ty theo giấy phép, mã số thuế, địa chỉ trụ sở, email chính thức | `src/consts.ts` (`COMPANY`, `CONTACT.email`), đặt `isPlaceholder: false` |
| N-04 | **Sáu ảnh chụp màn hình** từ bản demo 0.9.7: Tổng quan, Tiếp nhận, Khám bệnh, chỉ định cận lâm sàng, kê đơn, Thu ngân. Lưu ý: dữ liệu demo chưa có dòng thuốc trong đơn, phải nhập vài dòng mẫu trước khi chụp bước 04. Không để tên thật, số căn cước, số thẻ bảo hiểm hay chẩn đoán thật | `src/components/home/Hero.astro` và `VisitFlow.astro`, dùng `astro:assets` |
| N-05 | **Ảnh chia sẻ mạng xã hội** `og-default.png`, kích thước 1200×630 | `public/og-default.png` |

## P2 — trước khi làm phần liên quan

| # | Mục | Ghi chú |
|---|---|---|
| N-07 | Còn lại **trang Liên hệ** có làm không. Tính năng đã làm (D-56), Bảng giá đã làm (D-59) | Nếu làm thì thêm vào `src/pages/`, sitemap tự nhận |
| N-08 | **Trang liên hệ có form hay không.** Trang tĩnh không tự xử lý form; nếu cần gửi thì phải dùng dịch vụ ngoài (Formspree, Web3Forms, Cloudflare Worker…). Nếu chỉ hiện hotline và Zalo thì không cần gì thêm | Ảnh hưởng N-07 |
| N-09 | **Nơi chạy bản thật trên nexamed.vn**: Cloudflare Pages, Netlify, VPS hay chính GitHub Pages với tên miền riêng. Bản **xem thử** đã chạy trên GitHub Pages (D-55). Cần biết đã mua nexamed.vn chưa và ai quản lý DNS | Ảnh hưởng cách cấu hình tên miền và HTTPS |
| N-10 | **Ảnh chụp thật quầy tiếp nhận** của phòng khám pilot để thay cảnh vẽ tạm ở băng định vị. Không để mặt bệnh nhân trong khung hình | `src/components/home/Positioning.astro` |
| N-11 | **Công cụ phân tích** (Google Analytics, Plausible, hay không dùng) và có cần banner cookie không | Ảnh hưởng hiệu suất và quyền riêng tư |
| N-12 | Có đăng ký **Google Search Console** và gửi sitemap không | Sau khi lên tên miền thật |

## P3 — để sau

| # | Mục |
|---|---|
| N-13 | Trang danh mục riêng cho blog (`/blog/danh-muc/<slug>`) khi số bài tăng |
| N-14 | Nếu sau này cần người không biết code đăng bài: thêm SSR vào Astro, dùng CMS ngoài như Decap (lưu bài vào git, miễn phí), hay dựng app admin riêng — xem rủi ro đã nêu ở D-51 |
| N-15 | Khi nào quay lại làm website công ty NEXA Solution, và quan hệ giữa hai site (liên kết chéo, tên miền phụ hay riêng) |
| N-16 | Bản tiếng Anh cho nexamed.vn, nếu nhắm khách nước ngoài (hiện đã chốt chỉ tiếng Việt ở D-53) |

## Đã chốt trong phiên 2026-12-04

Hướng dự án (D-50), Astro thay Next.js (D-51), bỏ admin và database (D-52), chỉ tiếng Việt (D-53), bảng màu brief kết hợp phông Be Vietnam Pro (D-54).

## Đã chốt trong phiên 2026-12-08

N-06: link fanpage Facebook là `https://www.facebook.com/nexamedcom`, đã điền ở `src/consts.ts` (`CONTACT.facebook`).
