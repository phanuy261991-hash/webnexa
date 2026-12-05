# Design Principles: Nguyên tắc thiết kế

Áp dụng cho mọi giao diện của website NEXA Med. Mục tiêu: **đẹp, ấn tượng, có chiều sâu**, trông như do người thiết kế có chủ đích, **không giống mẫu do AI sinh ra**. Quyết định gốc: D-47 trong [DECISIONS.md](DECISIONS.md), thay thế D-31.

> **Lịch sử:** D-31 từng cấm màu xám, bóng đổ, blur và gradient. Ràng buộc đó làm giao diện nhạt và lỗi thời, nên người dùng đã gỡ bỏ (D-47). Phần dưới là quy tắc hiện hành.

## 1. Ràng buộc duy nhất: không được trông như AI sinh ra

Được tự do dùng gradient, bóng đổ, quầng sáng, lớp nhiễu, nghiêng 3D. Nhưng phải tránh các dấu hiệu "AI look" sau:

- **Gradient tím–xanh dương mặc định** (và các cặp màu rập khuôn khác). Gradient phải nằm trong tông thương hiệu.
- **Glassmorphism dùng bừa** ở mọi khối. Chỉ dùng khi có lý do (ví dụ lớp phủ của hộp thoại).
- **Lưới ba thẻ bo tròn giống hệt nhau** (icon tròn + tiêu đề + hai dòng mô tả) làm bố cục mặc định cho mọi mục.
- **Emoji làm icon.** Dùng SVG nét 2px, một bộ thống nhất.
- **Mọi thứ căn giữa**, mọi khối bọc trong khung bo tròn rời rạc.
- **Ảnh stock chung chung** và số liệu bịa.

## 2. Cách tạo chiều sâu (ưu tiên theo thứ tự)

1. **Lớp chồng thật:** ảnh giao diện sản phẩm xếp chồng, lệch nhau, nghiêng nhẹ trong không gian (`perspective` + `rotateY` khoảng 5 đến 8 độ).
2. **Nguồn sáng có chủ đích:** quầng sáng tròn (radial gradient) màu thương hiệu đặt lệch một góc, không phải nền phẳng đều.
3. **Lớp nhiễu rất mảnh** (SVG `feTurbulence`, opacity dưới 0.1) phủ lên nền gradient để tránh cảm giác phẳng lì.
4. **Lưới kỹ thuật mảnh** mờ dần ra rìa, gợi bối cảnh phần mềm.
5. **Bóng nhiều tầng** (gần, giữa, xa) thay vì một bóng đơn.
6. **Viền sáng 1px** ở cạnh trên của khối tối, mô phỏng ánh sáng hắt.

## 3. Nhịp điệu và bố cục

- **Xen kẽ nền sáng và nền đậm** giữa các section để mắt có điểm nghỉ và trang có nhịp. Mỗi trang tối đa hai băng đậm liền khối (đầu và chân trang), các băng giữa trang dùng nền sáng (D-58). Nền băng đậm dùng `--color-band` (gần đen ngả xanh, sáng hơn `--color-ink` một chút), không dùng `--color-ink` thuần cho băng lớn (D-57). Trên băng đậm: chữ phụ `--color-on-band`, chữ mờ `--color-on-band-dim`.
- **Không bọc mọi khối trong khung bo tròn.** Phân vùng bằng nền màu, đường kẻ mảnh và khoảng trắng.
- **Bố cục lệch** (2/3 + 1/3, chữ trái ảnh phải rồi đảo lại), không dàn đều.
- **Typography có chênh lệch mạnh:** tiêu đề lớn (`clamp` tới 60px), chữ phụ nhỏ, không dùng phông mono (chỉ Be Vietnam Pro).
- **Tương phản chữ** vẫn phải đạt WCAG AA (4.5:1 cho chữ thường, 3:1 cho chữ lớn).

## 4. Áp dụng với Tailwind và token

- Mọi màu, bán kính, bóng, gradient khai báo thành token trong `src/styles/tokens.css`; component chỉ dùng token, không hardcode mã màu.
- Bảng màu và bán kính theo brief NEXA Med (`docs/reference/BRIEF-nexamed-v1.md`). CSS ba tầng: `tokens.css` → `base.css` → `components.css`.
- Focus phải luôn thấy rõ: viền hoặc vòng đặc màu tương phản cao.

## 3b. Responsive (D-46)

Giao diện phải chạy tốt trên **mọi kích thước màn hình**, đặc biệt điện thoại và iPad. Thiết kế từ màn hình nhỏ lên (mobile-first).

| Mốc | Thiết bị | Bố cục |
|---|---|---|
| > 1080px | Máy tính để bàn, laptop | Menu ngang đầy đủ, lưới nhiều cột |
| ≤ 1080px | iPad ngang (1024px), laptop nhỏ | Menu ngang chuyển thành nút menu |
| ≤ 900px | iPad dọc (768px) | Hero một cột; lưới còn 2 cột |
| ≤ 720px | Máy tính bảng nhỏ, điện thoại ngang | Mọi lưới còn một cột |
| ≤ 560px | Điện thoại (390px, 414px) | Nút trải rộng, thu gọn khoảng cách |
| ≤ 380px | Điện thoại nhỏ (360px) | Ẩn phần chữ không thiết yếu |

**Quy tắc bắt buộc**
- **Không bao giờ cuộn ngang** ở bất kỳ kích thước nào. Lề hai bên tối thiểu 16px.
- Khi menu ngang bị ẩn, **phải có nút menu thay thế hoạt động được**. Ẩn menu mà không thay thế là lỗi.
- Vùng bấm tối thiểu 44×44px trên thiết bị cảm ứng.
- Bảng, biểu đồ, khối code rộng đặt trong khung `overflow-x: auto` riêng, không để tràn cả trang.
- Ảnh có `max-width: 100%`; khai báo sẵn tỉ lệ để không gây xô lệch bố cục (CLS).
- Dùng đơn vị tương đối và `clamp()` cho cỡ chữ tiêu đề.
- Không đặt `min-width` lớn hơn bề rộng màn hình cho bất kỳ phần tử nào.
- Kiểm tra ở ít nhất: 360px, 390px, 768px, 1024px, 1440px.

## 5. Kiểm tra

- ESLint hiện chỉ chặn `console.log` và `any`; không có luật máy kiểm tra giao diện. Giao diện kiểm bằng mắt qua ảnh chụp thật (`pnpm preview` + Playwright).
- Checklist review giao diện: có dấu hiệu AI look ở mục 1 không? chữ phụ đủ tương phản không? bố cục có dập khuôn không? có cuộn ngang ở 360px không?

## 6. Ngoại lệ

Ngoại lệ với các quy tắc trên phải được người dùng duyệt và ghi vào [DECISIONS.md](DECISIONS.md).
