# PRD 03: Form liên hệ / đăng ký demo

## Mục tiêu
Thu thập thông tin khách quan tâm sản phẩm, không để mất lead kể cả khi gửi email lỗi.

## Người dùng
Khách truy cập công khai.

## Yêu cầu chức năng (đã chốt)
- Route: `/[locale]/contact`; có thể nhúng nút đăng ký demo trên trang sản phẩm.
- Trang liên hệ thiết kế dạng landing page (lợi ích khi liên hệ, form, thông tin liên hệ, FAQ ngắn), tối ưu SEO theo [SEO.md](../SEO.md). Trang cảm ơn sau khi gửi form đặt `noindex`.
- Gửi qua Server Action: validate Zod → chống spam → lưu bảng `leads` → gửi email thông báo.
- Lỗi gửi email không làm mất bản ghi lead; trả thông báo thân thiện cho khách.
- Thông báo và nhãn form dùng next-intl (vi/en).
- Chống spam bằng honeypot hoặc Turnstile, có giới hạn tần suất.

## Chưa chốt
- Danh sách trường của form (dự kiến: tên, email, điện thoại, nội dung, sản phẩm quan tâm).
- Honeypot hay Turnstile, mức giới hạn tần suất (Q-11).
- Resend hay SMTP, email nhận thông báo (Q-12).
- Email xác nhận gửi cho khách: chưa quyết định.

## Ngoài phạm vi (v1)
CRM, chăm sóc lead tự động, đặt lịch.

## Tiêu chí hoàn thành
- Gửi form thành công tạo bản ghi `leads` và email.
- Giả lập lỗi email vẫn có bản ghi lead.
- Dữ liệu sai bị Zod chặn, thông báo lỗi đúng ngôn ngữ.

Liên quan: [DATABASE.md](../DATABASE.md) (bảng `leads` chứa dữ liệu cá nhân)
