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
- Render bằng ISR; tuân thủ quy tắc i18n: không hardcode chữ hiển thị.
- Thêm sản phẩm mới chỉ thêm route + nội dung, không sửa trang sản phẩm khác.

## Chưa chốt
- Thương hiệu: logo, màu, font, domain (Q-15).
- Nội dung chính, tính năng NEXA Med, thông tin liên hệ (Q-16).
- Danh sách section từng trang sản phẩm (Q-10).
- Giao diện mẫu/tham khảo: chưa có.

## Ngoài phạm vi
Đăng nhập khách hàng, thanh toán, portal khách hàng.

## Tiêu chí hoàn thành
- Trang chủ và NEXA Med chạy đủ 2 ngôn ngữ, responsive.
- `pnpm lint` và `pnpm typecheck` đạt; `vi.json` và `en.json` đủ key như nhau.
- Mỗi trang có metadata và hreflang đúng.

Liên quan: [ARCHITECTURE.md](../ARCHITECTURE.md), [I18N.md](../I18N.md)
