# Design Principles: Nguyên tắc thiết kế

Áp dụng cho mọi giao diện (site công khai và admin). Mục tiêu: **sắc nét, rõ ràng, tương phản cao**, trông như thiết kế có chủ đích, không mang dáng "AI look" (mờ ảo, xám, bóng loang, mẫu chung chung). Quyết định gốc: D-31 trong [DECISIONS.md](DECISIONS.md).

## 1. Điều cấm

**Màu xám**
- Cấm mọi thang xám: `gray`, `slate`, `zinc`, `neutral`, `stone` của Tailwind, mã hex xám, `text-muted-foreground` dạng xám nhạt.
- Chữ phụ không dùng xám nhạt. Phân cấp chữ bằng cỡ chữ, độ đậm, khoảng cách, hoặc màu đậm có sắc (mực đen ngả xanh, màu thương hiệu đậm).
- Nền và viền dùng trắng, màu mực đậm, màu thương hiệu hoặc màu nhấn. Không dùng "xám nhạt" để phân vùng.

**Bóng đổ mờ và loang**
- Cấm bóng có độ nhòe lớn: `shadow-sm/md/lg/xl/2xl`, `drop-shadow` mềm, glow, bóng "nổi" mờ quanh thẻ.
- Cần tách lớp: dùng viền rõ nét (1 đến 2px, màu đậm) hoặc bóng cứng (lệch cố định, độ nhòe bằng 0).

**Hiệu ứng mờ**
- Cấm `blur`, `backdrop-blur`, glassmorphism, lớp phủ mờ kính, ảnh hoặc chữ bị giảm `opacity` cho "nhẹ nhàng".
- Lớp phủ (overlay) dùng màu đặc hoặc độ phủ cao, không làm nhòe nền phía sau.

**Mẫu "AI look"**
- Gradient mềm, mesh, "blob"/orb phát sáng, chữ tiêu đề đổ gradient.
- Lưới 3 thẻ giống hệt nhau (icon tròn + tiêu đề + 2 dòng mô tả) làm bố cục mặc định cho mọi mục.
- Thẻ bo góc rất lớn kèm bóng nhẹ, icon emoji, ảnh minh họa mờ hoặc ảnh stock chung chung.

## 2. Ưu tiên

- **Tương phản cao:** chữ thường đạt tối thiểu WCAG AA (4.5:1); chữ lớn tối thiểu 3:1.
- **Cạnh sắc, viền rõ:** viền đặc, bo góc nhỏ và nhất quán trên toàn site.
- **Màu phẳng:** dùng màu đặc; chỉ dùng gradient khi có lý do rõ ràng và cạnh chuyển màu dứt khoát.
- **Phân cấp bằng typography và khoảng trắng:** có cỡ chữ và độ đậm khác biệt rõ; font có cá tính, thống nhất.
- **Hình ảnh rõ nét:** ảnh thật của sản phẩm (ví dụ ảnh chụp màn hình NEXA Med), minh họa vector (SVG) cạnh sắc, ưu tiên hơn ảnh stock.
- **Bố cục có chủ đích:** mỗi mục bố trí theo nội dung của nó, không dập khuôn.

## 3. Áp dụng với Tailwind và shadcn/ui

- Mọi màu, bán kính góc, độ đậm viền khai báo thành token trong `src/app/globals.css`; component chỉ dùng token, không hardcode mã màu.
- shadcn/ui mặc định dùng token xám (`muted`, `border`, `input`) và bóng nhẹ (`shadow-xs/sm`). **Khi thêm một component phải chỉnh lại**: token chuyển sang bảng màu không xám, bỏ class bóng, bỏ `backdrop-blur` (ví dụ lớp phủ của dialog), kiểm tra trạng thái hover/focus/disabled không dùng xám hay độ mờ.
- Trạng thái disabled: đổi bằng gạch chéo, viền đứt hoặc màu thương hiệu nhạt rõ nét, không giảm `opacity`.
- Focus: viền hoặc vòng đặc màu tương phản cao, không vòng sáng mờ.

## 4. Kiểm tra

- ESLint chặn class Tailwind thuộc nhóm cấm (thang xám, `blur`, `backdrop-blur`, `shadow-*` mờ) trong chuỗi className; xem `eslint.config.mjs`. Quy tắc chỉ bắt phần máy kiểm tra được; phần còn lại kiểm tra bằng mắt khi review.
- Checklist review giao diện: có màu xám không? có bóng hay hiệu ứng mờ không? chữ phụ đủ tương phản không? bố cục có dập khuôn không?

## 5. Chưa chốt

- Bảng màu thương hiệu (màu chính, màu nhấn, màu mực), font, bán kính góc, độ dày viền: chốt cùng Q-15 trong [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md). Trước khi chốt, `globals.css` chỉ dùng giá trị tạm, ghi rõ "TẠM".
- Danh sách ngoại lệ (nếu có): phải được người dùng duyệt và ghi vào DECISIONS.
