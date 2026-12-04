# NEXA Med — Brief bàn giao cho Claude Code dựng website

Mục đích: đưa mockup trang chủ đã duyệt thành website chạy thật tại `nexamed.vn`.

Kèm theo brief này là file `NEXA-Med_Website_index_v1.html` — mockup đã gộp thành một trang HTML chạy độc lập. Dùng nó làm nguồn tham chiếu chính xác về bố cục, màu và câu chữ.

---

## Cách bàn giao

1. Tạo thư mục dự án web trên máy, ví dụ `D:\nexamed-web`.
2. Chép vào đó hai file: `index.html` (mockup đã gộp) và brief này đổi tên thành `BRIEF.md`.
3. Mở Claude Code tại thư mục đó.
4. Câu lệnh mở đầu gợi ý:

> Đọc BRIEF.md và index.html. index.html là mockup đã duyệt của trang chủ. Dựng lại thành dự án Astro + Tailwind theo cấu trúc trong brief, tách mỗi section thành một component, giữ nguyên câu chữ và màu sắc. Chưa cần làm ba trang phụ, chỉ làm trang chủ trước rồi báo tôi kiểm.

---

## Yêu cầu kỹ thuật

**Stack đề xuất: Astro + Tailwind CSS.**
Lý do: trang này gần như toàn nội dung tĩnh, chỉ có accordion FAQ là tương tác. Astro xuất ra HTML tĩnh, tải nhanh, SEO tốt, host miễn phí được trên Cloudflare Pages hoặc Netlify. Next.js là lựa chọn thay thế nếu sau này cần nhiều trang động, nhưng hiện chưa cần.

Nếu muốn đơn giản hơn nữa, HTML tĩnh thuần cũng chạy được, nhưng sẽ lặp code giữa trang chủ và ba trang phụ.

**Bắt buộc:**
- HTML xuất ra từ server, không render bằng JavaScript phía client. Nội dung phải nằm sẵn trong HTML để Google và các AI đọc được.
- Không dùng thư viện animation nặng. Hiệu ứng tối đa là fade nhẹ khi cuộn, và phải tắt được khi người dùng bật `prefers-reduced-motion`.
- Mọi ảnh dùng `<img>` có `width`, `height`, `alt` tiếng Việt, định dạng WebP kèm fallback.
- Lighthouse Performance và SEO tối thiểu 90 trên mobile.
- Chạy được trên trình duyệt cũ của máy tính phòng khám, không dùng cú pháp CSS quá mới.

---

## Design token

Lấy từ bộ nhận diện NEXA Med. Khai báo trong `tailwind.config` hoặc CSS variable, không viết thẳng mã màu vào component.

| Token | Mã | Dùng cho |
|---|---|---|
| `ink` | `#0F1412` | Nền tối hero, phản biện, footer |
| `ink-text` | `#141A18` | Chữ chính trên nền sáng |
| `teal` | `#0A5C4C` | Nền băng định vị, nút phụ, tiêu đề nhấn |
| `teal-600` | `#0E7C66` | Màu thương hiệu chính, quầng sáng |
| `mint` | `#34B293` | Nút chính, chữ nhấn trên nền tối |
| `mint-soft` | `#9FE3CE` | Hoạ tiết nền, chữ phụ trên nền teal |
| `surface` | `#FFFFFF` | Thẻ nội dung |
| `bg` | `#F4F6F5` | Nền trang |
| `tint` | `#E9F1ED` | Thẻ nhấn vùng sáng |
| `muted` | `#5A6663` | Chữ phụ |
| `amber-bg` | `#FDF3E0` | Khối cảnh báo phạm vi |
| `amber-text` | `#6B4A0B` | Chữ trong khối cảnh báo |

**Chữ:** Geist, weight 400/500/600/700. Không dùng font mono. Mọi con số đặt `font-variant-numeric: tabular-nums`.

**Thang chữ:** h1 58px, h2 46px, h3 26px, body 17px, phụ 15px, nhỏ 14px. Letter-spacing âm cho tiêu đề: h1 `-0.04em`, h2 `-0.035em`.

**Bo góc:** nút và pill `999px`, thẻ `22px`, khung thiết bị `26px`, ô icon `13px`.

---

## Cấu trúc file đề xuất

```
src/
  layouts/BaseLayout.astro
  components/
    Nav.astro              thanh pill nổi
    Hero.astro             tiêu đề giữa + khung thiết bị
    PainPoints.astro       lưới bento 6 câu hỏi
    Positioning.astro      băng teal + bóng phòng khám
    VisitFlow.astro        5 bước luồng khám
    FeatureGrid.astro      bento 8 tính năng có icon
    Deployment.astro       bảng so sánh 3 kiểu cài
    DataSafety.astro       3 thẻ + khối hiện trạng
    Objection.astro        băng tối
    FitCheck.astro         hai cột phù hợp
    Testimonial.astro      trích dẫn phòng khám
    TrialCTA.astro         băng teal 4 bước
    Pricing.astro          thẻ giá
    Faq.astro              accordion
    AskAi.astro            nút mở AI
    About.astro            pháp nhân
    Footer.astro
  pages/
    index.astro
    tinh-nang.astro        làm sau
    bang-gia.astro         làm sau
    lien-he.astro          làm sau
public/
  images/screens/          ảnh chụp màn hình phần mềm
  nexamed-full.txt         tài liệu cho AI đọc
  favicon.svg
```

---

## Những chỗ còn là dữ liệu mẫu

Trong `index.html` có ba vùng gắn nhãn MẪU. Khi code, đưa hết sang một file nội dung riêng (`src/content/site.ts` hoặc tương đương) để sau này sửa một chỗ, và đánh dấu `TODO` rõ ràng:

1. **Trích dẫn phòng khám pilot** — tên phòng khám, địa điểm, tên và chức danh người phát biểu, nội dung trích dẫn, thời điểm bắt đầu dùng.
2. **Bảng giá** — giá mua đứt, giá thêm chi nhánh, phí duy trì năm thứ hai.
3. **Pháp nhân** — tên công ty theo giấy phép, mã số thuế, địa chỉ trụ sở, email.

Không đưa trang lên mạng khi ba vùng này còn dữ liệu mẫu.

---

## Ảnh chụp màn hình cần thay

Trong mockup là các khung rỗng có ghi chú. Cần 6 ảnh từ bản demo 0.9.7 tại `http://localhost:4173`:

| Vị trí | Ảnh cần |
|---|---|
| Hero, khung thiết bị lớn | Màn hình Tổng quan theo vai trò, số liệu trong ngày |
| Bước 01 | Màn hình Tiếp nhận, danh sách chờ trong ngày |
| Bước 02 | Màn hình Khám bệnh, tài khoản bác sĩ |
| Bước 03 | Danh sách chỉ định và tab Hình ảnh & Tài liệu |
| Bước 04 | Màn hình kê đơn thuốc |
| Bước 05 | Màn hình Thu ngân và phiếu thu in ra |

Lưu ý khi chụp:
- Dữ liệu demo hiện chưa có dòng thuốc trong đơn, phải nhập vài dòng mẫu trước khi chụp bước 04.
- Không để họ tên thật, số CCCD, số thẻ BHYT hay chẩn đoán thật trong ảnh. Dùng dữ liệu mẫu.
- Chụp ở độ phân giải tối thiểu 2560px chiều ngang rồi xuất WebP.

---

## Hình nền trang trí

Mockup đang dùng ba lớp SVG vẽ tay, giữ nguyên khi code:
- Hoạ tiết dấu cộng lặp (`<pattern>`), mờ 8–14%
- Đường nhịp tim, mờ 16–22%
- Quầng sáng: `div` bo tròn + `filter: blur(150px)`, opacity 0.14–0.5

Riêng cảnh phòng khám dạng bóng ở đáy băng định vị là hình vẽ tạm. Nếu có ảnh chụp thật quầy tiếp nhận của phòng khám pilot, thay vào vị trí đó, xử lý mờ bằng CSS mask chuyển dần lên trên. Không để mặt bệnh nhân trong khung hình.

---

## SEO và liên thông AI

- Thẻ title và meta description đã có trong `index.html`, giữ nguyên.
- Thêm JSON-LD `SoftwareApplication` với tên, mô tả, nhà phát triển NEXA Solution, giá, khu vực phục vụ Việt Nam.
- Tạo `public/nexamed-full.txt` mô tả đầy đủ sản phẩm bằng tiếng Việt, dùng cho khối Hỏi AI. Nội dung phải khớp đúng phạm vi thật: không ghi tính năng chưa có (chi trả BHYT, LIS, PACS, công nợ bệnh nhân, chữ ký số).
- Năm nút trong khối Hỏi AI trỏ tới từng dịch vụ AI với câu hỏi đã encode sẵn trong URL. Nút "Chép câu hỏi" dùng Clipboard API, có fallback khi trình duyệt chặn.
- Thêm `sitemap.xml` và `robots.txt`.

---

## Accordion FAQ

Dùng `<details>` và `<summary>` thuần, không cần JavaScript. Thêm dấu cộng xoay 45 độ khi mở bằng CSS. Mở sẵn câu đầu tiên.

---

## Thứ tự làm

1. Dựng khung Astro, khai báo token, layout, Nav, Footer.
2. Dựng trang chủ đủ 17 section theo `index.html`.
3. Kiểm responsive ở 1440, 1024, 768, 390.
4. Kiểm Lighthouse, sửa cho đạt 90 mobile.
5. Thay ảnh chụp màn hình thật.
6. Làm ba trang phụ.
7. Điền dữ liệu thật vào ba vùng MẪU, rồi mới deploy.
