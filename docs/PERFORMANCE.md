# Performance

Ưu tiên hiệu suất tải trang. Trang có hiệu ứng nhưng **đơn giản, không phức tạp, không làm nặng khi tải**. Quyết định gốc: D-34 trong [DECISIONS.md](DECISIONS.md). Các con số ngân sách ở mục 2 là **đề xuất, chưa duyệt, điều chỉnh sau khi đo thực tế**.

## 1. Mục tiêu

Core Web Vitals đạt mức "Good" của Google, đo ở p75 trên di động:

| Chỉ số | Mục tiêu |
|---|---|
| LCP (tải nội dung chính) | ≤ 2.5 giây |
| INP (độ phản hồi) | ≤ 200 ms |
| CLS (xô lệch bố cục) | ≤ 0.1 |

Lighthouse di động: Performance, SEO, Accessibility, Best Practices đề xuất ≥ 90 trên các trang chính.

## 2. Ngân sách (đề xuất)

- JavaScript tải ban đầu của một trang công khai: đề xuất ≤ 170 KB gzip.
- Ảnh hero: đề xuất ≤ 200 KB; ảnh trong trang: có `sizes`, định dạng AVIF/WebP.
- CSS: Tailwind chỉ sinh class đã dùng; bản build hiện tại khoảng 7 KB.
- Chỉ tải tối đa 2 họ font, tối đa 3 độ đậm.

## 3. Quy tắc render và JavaScript

- Server Component là mặc định; trang công khai dựng bằng ISR, trả HTML đầy đủ.
- `"use client"` chỉ cho thành phần nhỏ ở lá cây component (nút chuyển ngôn ngữ, menu di động, form), không đặt ở layout hay trang.
- Thành phần nặng tải theo yêu cầu bằng `dynamic import`.
- **Code admin và Tiptap không được lọt vào bundle trang công khai.** Kiểm tra bằng kích thước JS của từng route trong kết quả `pnpm build`.
- Không thêm thư viện lớn khi có thể dùng CSS hoặc code ngắn; thêm dependency mới phải cân nhắc kích thước.

## 4. Ảnh và font

- Ảnh qua `next/image`, luôn khai `width`/`height` hoặc dùng `fill` có khung cố định để tránh CLS; mặc định lazy; `priority` chỉ cho ảnh LCP.
- Ảnh upload từ admin phải được giới hạn dung lượng và nén/đổi kích thước ở server (Q-07).
- Font qua `next/font`, subset `latin` và `vietnamese`, `display: swap`. Hiện dùng font hệ thống, không tải font ngoài; chọn font thương hiệu cùng Q-15.
- Không nhúng ảnh hay video nặng làm nền tự phát.

## 4b. Script bên thứ ba

- Tối thiểu. Analytics tải sau tương tác (`next/script` với `strategy="lazyOnload"`); không đặt chat widget hay script quảng cáo nặng ở trang đầu khi chưa được duyệt.
- Mỗi script bên thứ ba mới phải ghi lý do và ước lượng kích thước.

## 5. Hiệu ứng (animation)

Nguyên tắc: hiệu ứng chỉ để dẫn mắt và tạo cảm giác phản hồi, không để trang trí nặng. Hiệu ứng phải tuân [DESIGN_PRINCIPLES.md](DESIGN_PRINCIPLES.md) (sắc nét, không mờ).

**Được phép (dùng CSS, khai báo thành lớp dùng chung trong `src/styles/`):**
- Hover/focus đổi màu hoặc dịch chuyển nhẹ (`transform`, `color`, `background-color`).
- Hiệu ứng vào trang một lần: trượt hoặc phóng nhẹ bằng `transform`, thời lượng ≤ 300 ms, **kết thúc ở trạng thái rõ nét hoàn toàn**.
- Hiện dần phần tử khi cuộn tới, bằng CSS hoặc một thành phần client rất nhỏ dùng `IntersectionObserver`, chạy một lần mỗi phần tử.
- Chuyển trạng thái mở/đóng đơn giản (menu, FAQ) bằng CSS.

**Quy tắc kỹ thuật:**
- Chỉ animate `transform` và màu. Không animate `width`, `height`, `top`, `left`, `margin`, `box-shadow`, `filter`.
- Thời lượng ≤ 300 ms, easing chuẩn; không hiệu ứng chạy lặp liên tục.
- **Tôn trọng `prefers-reduced-motion`**: tắt hoặc giảm hiệu ứng khi người dùng bật tùy chọn này.
- Không làm tụt Core Web Vitals: hiệu ứng không được gây dịch chuyển bố cục (CLS) hay chặn tương tác (INP).
- Không để trạng thái nghỉ bị mờ (opacity thấp); opacity chỉ xuất hiện trong chuyển động ngắn và kết thúc ở 1.

**Cấm khi chưa được người dùng duyệt:** thư viện animation (framer-motion, gsap, lottie, three.js...), parallax, scroll-jacking, video nền tự phát, hiệu ứng particle/canvas, hiệu ứng theo con trỏ chuột.

Danh sách hiệu ứng được duyệt cho từng trang landing chốt cùng Q-25.

## 6. Cache và mạng (khi triển khai)

- ISR để trang công khai phục vụ từ cache.
- Nginx: nén gzip hoặc brotli, HTTP/2, `Cache-Control` dài cho `/_next/static` (file có hash).
- CDN (ví dụ Cloudflare): chưa chốt (Q-17).

## 7. Đo lường

- Mỗi giai đoạn trang công khai: chạy `pnpm build` và ghi lại kích thước JS từng route; chạy Lighthouse trên trang mới.
- Lighthouse CI với ngưỡng ở mục 1: thêm ở giai đoạn 1 (T-108) và đưa vào CI ở giai đoạn 7.

## 8. Checklist khi thêm hoặc sửa một trang công khai

- [ ] Phần lớn là Server Component; client component nhỏ và có lý do.
- [ ] Ảnh qua `next/image`, đúng kích thước, `priority` chỉ cho ảnh LCP.
- [ ] Không thêm dependency lớn hoặc script bên thứ ba mới chưa được duyệt.
- [ ] Hiệu ứng thuộc danh sách "được phép", có xử lý `prefers-reduced-motion`.
- [ ] Không gây dịch chuyển bố cục; đã kiểm tra Lighthouse.
- [ ] JS của route không vượt ngân sách (mục 2).
