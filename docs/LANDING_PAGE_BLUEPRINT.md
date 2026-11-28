# Landing Page Blueprint

Định hướng bố cục cho trang chủ, trang sản phẩm và trang liên hệ, dựa trên phân tích trang tham khảo **vttechsolution.com** (người dùng thích bố cục và thiết kế của trang này). Quyết định gốc: D-38 trong [DECISIONS.md](DECISIONS.md).

File này nói về **bố cục và nội dung**. Quy tắc hình thức ở [DESIGN_PRINCIPLES.md](DESIGN_PRINCIPLES.md), SEO ở [SEO.md](SEO.md), hiệu ứng và ngân sách ở [PERFORMANCE.md](PERFORMANCE.md).

## 1. Phạm vi phân tích trang tham khảo

Đã đọc: trang chủ, một trang sản phẩm (`/phan-mem-nha-khoa`), trang liên hệ, `robots.txt`, `sitemap.xml`. Công cụ chỉ trả về nội dung đã chuyển sang văn bản, **không có CSS và thẻ `<head>`**. Vì vậy **màu sắc, font, bán kính góc, bóng, thư viện hiệu ứng, thẻ meta của trang đó không xác định được**. Phần dưới chỉ dùng những gì đọc được: thứ tự section, cấu trúc điều hướng, kiểu nội dung, cách dùng bằng chứng.

## 2. Điều nên học từ trang tham khảo

- **Phân tầng rõ theo nhóm khách hàng.** Họ chia sản phẩm theo ngành (nha khoa, spa, phòng khám), mỗi ngành có bộ trang Tổng quan, Tính năng, Chi phí. Cấu trúc này giúp mỗi trang nhắm một nhóm từ khóa riêng.
- **Mạch landing page lặp lại có kỷ luật:** hero → hệ sinh thái → nhóm tính năng → tin tức/cập nhật → cam kết (bảo mật, dễ dùng) → số liệu → nhận xét khách hàng → logo khách hàng → danh sách sản phẩm → dải kêu gọi hành động → footer.
- **Bằng chứng cụ thể thay vì lời hứa chung:** số dự án, số người dùng, tên người thật kèm chức danh và nơi công tác, logo khách hàng.
- **Nội dung bám quy định ngành.** Họ đăng bài theo thông tư của Bộ Y tế. Với NEXA Med, đây là nguồn từ khóa và niềm tin rất tốt.
- **Nhiều kênh liên hệ:** hotline, email, Zalo OA, form, thanh liên hệ nổi.
- **Ảnh thật của phần mềm** (ảnh chụp màn hình, mockup) thay vì ảnh stock.

## 3. Lỗi của trang tham khảo, NEXA Solution phải tránh

| Lỗi quan sát được | Cách làm của chúng ta |
|---|---|
| Nhiều nút chính trỏ `href="#"` (Thử miễn phí, Yêu cầu demo, Bắt đầu trải nghiệm) | Mọi CTA phải trỏ tới URL thật. ESLint/review chặn `href="#"` |
| Hero không có CTA, nút chính nằm trên header | Hero bắt buộc có CTA chính |
| H1 là tên thương hiệu ("Giải pháp quản lý VTTECH SOLUTION"), yếu về từ khóa | H1 theo nhóm từ khóa, ví dụ "Phần mềm quản lý phòng khám NEXA Med" |
| Trang sản phẩm lặp lại gần hết nội dung trang chủ | Mỗi trang có nội dung riêng; phần dùng lại chỉ là CTA và footer |
| Sáu ô tính năng dùng chung một icon; tám logo dùng chung một `alt` | Mỗi mục có icon và `alt` riêng, mô tả đúng nội dung |
| Menu cha dùng `javascript:;` | Menu dùng thẻ `<a>` thật hoặc `<button>` đúng ngữ nghĩa |
| Tuyên bố "Top #1" không dẫn nguồn; "700+" dùng cho hai nghĩa khác nhau | Chỉ nêu số liệu có thật, có nguồn; mỗi số một ý nghĩa |
| Sitemap chứa `/login/login` trong khi robots chặn | Sitemap chỉ chứa trang được lập chỉ mục (đã xử lý trong `sitemap.ts`) |
| Trang chủ có hai URL (`/` và `/trang-chu`) | Mỗi trang một URL chuẩn, có canonical |
| Chỉ tiếng Việt, không có hreflang | Song ngữ vi/en, hreflang đầy đủ |
| Khối lặp cho carousel làm nặng DOM | Hạn chế carousel; ưu tiên lưới tĩnh |

## 4. Bố cục đề xuất

Ký hiệu: **(B)** bắt buộc, **(T)** tùy nội dung có sẵn.

### 4.1 Trang chủ NEXA Solution (`/[locale]`)

Vai trò: giới thiệu công ty, dẫn khách sang từng sản phẩm.

1. **Header (B):** logo, menu (Sản phẩm, Giải pháp, Blog, Về chúng tôi, Liên hệ), nút chuyển ngôn ngữ, CTA "Đăng ký demo". Dính khi cuộn.
2. **Hero (B):** H1 nêu công ty làm gì cho ai, một đoạn phụ 1 đến 2 câu, CTA chính ("Đăng ký demo") và CTA phụ ("Xem sản phẩm"), ảnh thật của phần mềm.
3. **Sản phẩm (B):** thẻ cho NEXA Med (sau này NEXA Edu, NEXA ERM), mỗi thẻ có tên, một câu mô tả, liên kết tới trang riêng.
4. **Vấn đề và cách giải quyết (B):** 3 đến 4 mục, mỗi mục nêu khó khăn thực tế và cách NEXA xử lý.
5. **Vì sao chọn NEXA (B):** cam kết về bảo mật, hỗ trợ, tuân thủ quy định. Nêu cụ thể, không nói chung chung.
6. **Số liệu (T):** chỉ khi có số thật, mỗi số một ý nghĩa.
7. **Khách hàng hoặc nhận xét (T):** cần sự đồng ý của khách hàng mới đăng tên và logo.
8. **Bài viết mới nhất (B, sau khi có blog):** 3 bài gần nhất.
9. **Dải CTA (B):** một câu mời và một nút tới `/contact`.
10. **Footer (B):** thông tin công ty, cột liên kết, liên hệ, mạng xã hội, trang pháp lý.

### 4.2 Trang sản phẩm, ví dụ NEXA Med (`/[locale]/nexa-med`)

Vai trò: thuyết phục và thu lead cho một sản phẩm. Đây là trang chính để SEO theo từ khóa sản phẩm.

1. **Hero (B):** H1 chứa từ khóa chính ("Phần mềm quản lý phòng khám NEXA Med"), đoạn phụ nêu lợi ích chính, CTA chính, ảnh chụp màn hình thật.
2. **Dành cho ai (B):** nêu rõ đối tượng (phòng khám, bác sĩ, nhân viên lễ tân...).
3. **Tính năng chính (B):** 6 đến 8 mục, mỗi mục có icon riêng, tiêu đề H3 theo lợi ích, 1 đến 2 câu mô tả.
4. **Tính năng nổi bật, xen kẽ chữ và ảnh (B):** 3 đến 5 khối, mỗi khối một ảnh thật, một H2 và các gạch đầu dòng.
5. **Tuân thủ quy định (B với NEXA Med):** dẫn đúng tên văn bản và điều khoản. Chỉ ghi điều kiểm chứng được.
6. **Bảo mật dữ liệu (B với NEXA Med):** dữ liệu bệnh nhân là dữ liệu nhạy cảm, cần nói rõ cách bảo vệ.
7. **Quy trình triển khai (T):** các bước từ liên hệ tới vận hành.
8. **Số liệu, khách hàng, nhận xét (T):** như trang chủ.
9. **Bảng giá hoặc "liên hệ báo giá" (T):** chưa chốt có công khai giá không (Q-27).
10. **FAQ (B):** 5 đến 8 câu hỏi thật, dùng JSON-LD `FAQPage`.
11. **Dải CTA (B)** và **footer (B)**.

### 4.3 Trang liên hệ (`/[locale]/contact`)

1. **Hero ngắn (B):** H1 và một câu nêu điều khách nhận được khi liên hệ.
2. **Form (B):** đặt ngay đầu trang, ít trường, nêu rõ sẽ phản hồi trong bao lâu.
3. **Kênh liên hệ khác (B):** điện thoại, email, Zalo, địa chỉ, giờ làm việc.
4. **FAQ ngắn (T)** và **footer (B)**.
5. Trang cảm ơn sau khi gửi đặt `noindex`.

## 5. Ràng buộc khi dựng

- Section dựng từ bộ component dùng chung (`Hero`, `FeatureGrid`, `AlternatingFeature`, `StatsBand`, `LogoStrip`, `TestimonialList`, `Faq`, `CtaBand`) đặt trong `src/features/products` hoặc `src/components`; trang chỉ ghép section và truyền nội dung. Thêm sản phẩm mới chỉ thêm nội dung.
- Mỗi trang **đúng một H1**; tiêu đề section là H2; mục trong section là H3.
- Mỗi trang một CTA chính, lặp lại ở hero và dải CTA cuối. Mọi CTA trỏ URL thật.
- Toàn bộ chữ nằm trong `messages/vi.json` và `messages/en.json`, hoặc trong DB khi admin sửa được (PRD 05).
- Section tĩnh là Server Component. Chỉ phần cần tương tác (menu di động, FAQ đóng mở, form) mới là client component.
- Hiệu ứng: hover, hiện dần khi cuộn. Không carousel tự chạy, không parallax, không video nền. Ảnh hero đặt `priority`, ảnh còn lại lazy.
- Mọi số liệu và trích dẫn phải có thật và được phép công bố. Không có thì bỏ section, không dùng số giả.

## 6. Chưa chốt

- Q-25: nội dung từng section, ảnh chụp màn hình NEXA Med, có số liệu và khách hàng thật để đăng không.
- Q-27: trang sản phẩm có công khai bảng giá không; có làm trang riêng cho Tính năng và Chi phí như trang tham khảo không.
- Q-28: các kênh liên hệ thật (hotline, Zalo OA, địa chỉ, giờ làm việc) và có dùng thanh liên hệ nổi không.
- Q-15: bảng màu, font, logo. Hiện `tokens.css` dùng giá trị tạm. **Không sao chép màu và font của trang tham khảo**; học bố cục, không sao chép nhận diện.
