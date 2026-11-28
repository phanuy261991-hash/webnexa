# PRD 01: Site công khai

## Mục tiêu
Giới thiệu công ty NEXA Solution và từng sản phẩm; điều hướng khách tới form liên hệ/đăng ký demo.

## Người dùng
Khách truy cập (khách hàng tiềm năng, đối tác) tiếng Việt hoặc tiếng Anh.

## Yêu cầu chức năng (đã chốt)
- Route: `/[locale]` (NEXA Solution), `/[locale]/nexa-med`; sau này `/nexa-edu`, `/nexa-erm`. `locale` là `vi` hoặc `en`.
- Header, footer, chuyển ngôn ngữ dùng chung cho mọi trang.
- Mỗi trang có metadata (title, description) và hreflang cho cả hai ngôn ngữ.
- Trang sản phẩm dựng từ các section cố định; nội dung sau này sửa được từ admin (xem PRD 05).
- Trang chủ, trang sản phẩm và trang liên hệ thiết kế dạng landing page: các section nối tiếp có chủ đích (hero nêu rõ lợi ích, tính năng, bằng chứng bằng ảnh chụp màn hình sản phẩm, FAQ, lời kêu gọi hành động). Mỗi trang một từ khóa chính và một CTA chính.
- Hiệu ứng đơn giản và nhẹ (hover, hiện dần khi cuộn); chỉ dùng hiệu ứng thuộc danh sách được duyệt trong [PERFORMANCE.md](../PERFORMANCE.md), tôn trọng `prefers-reduced-motion`.
- Tối ưu từ khóa theo [SEO.md](../SEO.md): title, description, H1, H2, đoạn mở đầu, alt ảnh, URL, JSON-LD.
- Không gộp mọi sản phẩm vào một trang dài: mỗi sản phẩm có URL riêng.
- **Trang chủ viết ở mức công ty (D-48)**, nội dung phải còn đúng khi có thêm NEXA Edu và NEXA ERM. NEXA Med chỉ chiếm một khối giới thiệu gọn; chi tiết tính năng nằm ở trang sản phẩm.
- Render bằng ISR; tuân thủ quy tắc i18n: không hardcode chữ hiển thị.
- Thêm sản phẩm mới chỉ thêm route + nội dung, không sửa trang sản phẩm khác.

## Chưa chốt
- Thương hiệu: logo, màu, font, domain (Q-15).
- Nội dung chính, tính năng NEXA Med, thông tin liên hệ (Q-16).
- Nội dung từng section và hiệu ứng được duyệt (Q-25); trường sửa được từ admin (Q-10); bảng giá (Q-27); kênh liên hệ (Q-28); số liệu và khách hàng thật (Q-29).
- Bố cục chi tiết từng trang: xem [LANDING_PAGE_BLUEPRINT.md](../LANDING_PAGE_BLUEPRINT.md).
- Từ khóa mục tiêu từng trang (Q-22).
- Giao diện mẫu/tham khảo: chưa có.

## Ngoài phạm vi
Đăng nhập khách hàng, thanh toán, portal khách hàng.

## Tiêu chí hoàn thành
- Trang chủ và NEXA Med chạy đủ 2 ngôn ngữ, responsive.
- `pnpm lint` và `pnpm typecheck` đạt; `vi.json` và `en.json` đủ key như nhau.
- Mỗi trang có metadata và hreflang đúng.

Liên quan: [ARCHITECTURE.md](../ARCHITECTURE.md), [I18N.md](../I18N.md)
