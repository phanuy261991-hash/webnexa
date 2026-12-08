# CURRENT: Trạng thái hiện tại

Cập nhật lần cuối: 2026-12-08

**Đọc file này đầu mỗi phiên**, sau đó đọc [CLAUDE.md](../CLAUDE.md) và [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md). Cuối phiên: cập nhật file này, [TASK.md](TASK.md), [CHANGELOG.md](CHANGELOG.md).

## Dự án này là gì

Website giới thiệu **NEXA Med** — phần mềm quản lý phòng khám của NEXA Solution. Tên miền dự kiến `nexamed.vn`. **Astro 7 xuất HTML tĩnh, chỉ tiếng Việt, có blog bằng Markdown. Không React, không database, không admin.**

Đổi hướng ngày 2026-12-04 (D-50 đến D-54): trước đó dự án là website công ty NEXA Solution dùng Next.js. Người dùng đưa brief và mockup riêng cho NEXA Med, chọn Astro, bỏ admin. Hướng cũ tạm dừng; toàn bộ tài liệu và mã của nó còn nguyên ở nhánh `chore/init-nextjs`.

Brief và mockup gốc đã duyệt nằm ở `docs/reference/` — đó là nguồn chính xác về bố cục và câu chữ.

## Trạng thái

- Nhánh hiện tại: `feat/nexamed-astro` (cắt từ `chore/init-nextjs`). Remote `origin` = `github.com/phanuy261991-hash/webnexa` (private).
- **Đã chạy được:** `pnpm build` ra 6 trang tĩnh (trang chủ, blog, 3 bài, 404), `pnpm lint` sạch, `pnpm check` 0 lỗi.
- Trang chủ đủ 16 section. Blog có 3 bài mẫu, RSS, JSON-LD.
- **SEO đã được kiểm trên HTML build thật** và sửa ba lỗi (xem "Bài học" bên dưới).
- Đã kiểm bằng ảnh chụp thật qua `pnpm preview` ở 390px, 768px, 1440px: không cuộn ngang, phông tải đúng.
- **Lighthouse mobile đã đạt:** Performance, SEO, Best Practices đều 100; Accessibility 95 → sửa gạch chân → đo lại 100. Một lần đo ngẫu nhiên ra Performance 83 (TBT 670 ms) là nhiễu máy; đo lại ba lần đều 100, nên khi đo hãy chạy lặp vài lần rồi lấy giá trị ổn định. Kiểm 11 cỡ màn hình 320–1920px, không cuộn ngang, vùng bấm đều ≥ 44px. Chạy lại Lighthouse sau khi thay ảnh chụp màn hình thật vì ảnh có thể kéo LCP xuống.
- **Đã đưa lên GitHub 2026-12-04:** nhánh `feat/nexamed-astro` và `main` cùng ở commit `995a053` (`main` được đẩy tiến thẳng theo yêu cầu trực tiếp của người dùng, không force-push). Repo là private, chưa có hosting nên chưa phải là đưa trang lên mạng. Từ đây quay lại quy tắc cũ: làm trên nhánh riêng, push và gộp qua pull request khi người dùng yêu cầu.

## Bài học — đừng lặp lại

**Canonical từng sai.** `Seo.astro` dùng `Astro.url.pathname`, nhưng Astro build với `format: "file"` nên pathname là `/blog.html`. Canonical trỏ `/blog.html` trong khi sitemap và liên kết nội bộ dùng `/blog` → Google thấy hai URL cho một nội dung. Đã sửa bằng hàm `cleanPath()`. **Đừng bỏ hàm đó.** Quy tắc: sau mỗi lần build phải đọc HTML trong `dist/` để kiểm canonical, `og:url`, sitemap có khớp nhau không. Checklist đầy đủ ở [SEO.md](SEO.md) mục 6. Cũng đã ghi vào bộ nhớ dự án.

**Mở file `dist/` trực tiếp sẽ mất hết CSS** vì đường dẫn `/_astro/` không phân giải với `file://`. Muốn xem hoặc chụp ảnh phải chạy `pnpm preview` (cổng 4321).

**Không code giao diện khi chưa duyệt mockup (D-41).** Từng vi phạm một lần ở dự án cũ và phải hoàn tác.

## Đã làm (2026-12-04): trang tính năng và trang Về chúng tôi

Người dùng duyệt cả hai bộ mockup và yêu cầu làm. Đã code, chưa push:
- `/tinh-nang` (trang tổng hợp) và `/tinh-nang/{dat-lich-tiep-nhan,kham-benh,kho-thuoc}`. Dữ liệu ở `src/data/features.ts`, component ở `src/components/feature/` và `PageHero.astro`. Nội dung chỉ lấy từ `public/nexamed-full.txt`; ảnh chụp màn hình còn là khung giữ chỗ. Mỗi trang có JSON-LD (BreadcrumbList, FAQPage). Menu "Tính năng" bấm vào trang tổng hợp, không xổ danh sách; trang chủ có liên kết sang các trang này.
- `/ve-chung-toi` thay khối `#congty` ở trang chủ (đã xoá `About.astro`). Component ở `src/components/about/`. Đã bỏ khối đội ngũ và đối tác/khách hàng theo yêu cầu. Còn dữ liệu mẫu có nhãn cam "Mẫu": 4 con số, mốc lịch sử "20XX", pháp nhân, email, địa chỉ, giờ hỗ trợ, câu chữ sứ mệnh/tầm nhìn. **Phải thay bằng dữ liệu thật trước khi đăng** (cùng ba vùng mẫu cũ).
- Số liệu chạy từ 0 bằng script nhỏ (IntersectionObserver), chữ số vẫn nằm sẵn trong HTML, bỏ qua khi `prefers-reduced-motion`. Đổi so với mockup (mockup dùng CSS `@property`) vì CSS sinh số không nằm trong HTML mà Google đọc được.
- Sáu trang còn thiếu đã viết ngày 2026-12-08 (xem mục "Đã làm (2026-12-08): sáu trang tính năng").
- Đã kiểm tra: không cuộn ngang ở 360 đến 1440px, vùng bấm ≥44px, mỗi trang một `<h1>`, không nhảy cấp heading, không lỗi console. Lighthouse mobile (một lần đo, có nhiễu): `/tinh-nang/kho-thuoc` 99/100/100/100, `/ve-chung-toi` 100 Performance, 100 Accessibility, 100 SEO, 100 Best Practices; `/tinh-nang`, `kham-benh`, `dat-lich-tiep-nhan` đạt 100 ở cả bốn mục.

## Đã làm (2026-12-05): Blog nền tối

Người dùng duyệt mockup và Blog đã đổi sang phần đầu nền tối, menu tối giống các trang mới: `src/pages/blog/index.astro` và `[...slug].astro` dùng `PageHero` (thêm chế độ `compact`, khe `meta` và khe `actions` tuỳ chọn). Thẻ bài viết bo góc có bóng, khung kêu gọi cuối bài nền tối, bài liên quan thành thẻ. Thân bài giữ nguyên. Danh mục ở đầu trang danh sách chỉ là nhãn hiển thị (trang tĩnh không lọc), không phải liên kết. Lighthouse mobile `/blog` và một bài: 99/100/100/100. Còn menu trắng (`on-light`) chỉ dùng cho trang 404.

## Đã làm (2026-12-05): Giảm độ tối của băng nền đậm (D-57)

Người dùng thấy web quá nhiều mảng tối; thử nền teal (mockup B) thì thấy quá sáng, nên chốt mức giữa: giữ phong cách gần đen có quầng teal nhưng nền băng dùng `--color-band` `#12332c` (sáng hơn ink một chút). Nhánh `feat/teal-palette` (cắt từ `main` sau khi PR #1 gộp). Muốn chỉnh độ sáng chỉ đổi một giá trị trong `src/styles/tokens.css`. **Chưa commit, chưa gộp vào `main`**; chờ người dùng xem bản dev và chốt độ sáng. Lighthouse accessibility đã đo lại: 100 ở trang chủ, `/ve-chung-toi`, `/tinh-nang/kho-thuoc` và một bài blog.

## Đã làm (2026-12-05): Trang chủ chỉ còn Hero và Chân trang đậm (D-58)

Sau D-57 người dùng vẫn thấy một số chỗ quá tối, nên chọn chỉ giữ Hero và Chân trang ở dạng đậm. Băng định vị, khối "Câu hỏi quan trọng…" và khối "Dùng thử 15 ngày" sang nền sáng `--color-tint`; thẻ nhỏ nền đậm giữ nguyên. Trang trong (tính năng, Về chúng tôi, Blog) vẫn có đầu trang đậm và chân trang đậm như D-57. Lighthouse accessibility trang chủ 100, không cuộn ngang ở 390px.

## Đã làm (2026-12-07): Khối "Dùng thử 15 ngày" làm lại

Người dùng duyệt mockup A (hai cột, thẻ trắng bốn bước dọc) trong số ba hướng A/B/C. Code ở `src/components/home/TrialCta.astro`, nhánh `feat/trial-two-col`. Mockup B (khối số 15) và C (thanh tiến trình ngang) đã loại.

## Đã làm (2026-12-08): trang bảng giá `/bang-gia` (D-59)

Code xong theo mockup đã duyệt (https://claude.ai/artifact/VwMf76ds4Y4a5FRJrqgcsP), **chưa commit**. Trang gồm đầu trang + thẻ "Giá đã gồm", ba thẻ gói, NEXA Core, bảng so sánh, mục bật thêm, ba cách cài, hỏi đáp. Component ở `src/components/pricing/`, dữ liệu ở `src/data/pricing.ts`, cách chia gói ở `docs/PRICING.md`. `Pricing.astro` đã gỡ khỏi trang chủ, năm liên kết `/#gia` đã đổi sang `/bang-gia`, mục 9 `nexamed-full.txt` đã viết lại.

Đã kiểm: lint, check, build sạch; canonical và sitemap đúng, cả khi build dưới `/webnexa`; không cuộn ngang ở 360–1440px; không lỗi console; Lighthouse mobile 99–100 / 100 / 100 / 100; đã xem ảnh 390px. Liên kết chân trang cao 18px từng vi phạm quy tắc 44px (T-277), đã sửa ở phiên sau.

Ba điều phải giữ đúng: giá gói Phòng khám là **số giả định** nên giữ nhãn cam (`PRICING_IS_PLACEHOLDER`); gói Chuỗi để dạng **liên hệ**; câu chữ là "phù hợp 1–5 người dùng" chứ không phải "tối đa".

## Đã làm (2026-12-08): dải con số trang chủ

Mockup F do người dùng chọn, code ở `src/components/home/KeyNumbers.astro` (giữa Hero và PainPoints), **chưa commit**. Con số lớn 15.844 mã ICD-10 cùng bốn hàng 5 bước, 12 tháng, 8 nhóm, 24/7 hỗ trợ; số chạy từ 0, tôn trọng giảm chuyển động. Người dùng xác nhận **hỗ trợ 24/7 là thật**, nên đã sửa `TrialCta`, `AboutContact`, `nexamed-full.txt`. Lighthouse mobile 99 / 100 / 100. Cũng đã gỡ `offers` khỏi JSON-LD trang chủ.

Cũng trong phiên này, theo yêu cầu người dùng: (1) hình thức bán ghi thống nhất là **"Mua bản quyền sử dụng"** cho khớp pháp lý, thay cho "mua đứt" và "mua bản quyền" ở `Deployment`, `Faq`, `/bang-gia`, `nexamed-full.txt`, `PRICING.md`; (2) liên kết chân trang cao tối thiểu 44px. Từ ngữ pháp lý khác vẫn nên được người có chuyên môn rà lại trước khi đăng.

## Đã làm (2026-12-08): sáu trang tính năng còn thiếu

Nhánh `feat/feature-pages`, **chưa commit**. Thêm `can-lam-sang`, `ke-don-dieu-tri`, `thu-ngan-so-quy`, `lich-lam-viec`, `nhieu-chi-nhanh`, `bao-cao` vào `src/data/features.ts`, dùng nguyên khung trang tính năng sẵn có (không có giao diện mới nên không dựng mockup). Mỗi trang có bốn bước, các khối "Điểm nổi bật", ô "Điều cần biết trước khi chọn" và hỏi đáp có nêu **nhóm đó nằm ở gói nào**. Nội dung lấy từ danh sách nhóm trong `docs/PRICING.md` và `nexamed-full.txt`, không thêm tính năng ngoài nguồn. Đã bỏ `Upcoming.astro` và mảng `upcoming`; ba bước cuối của luồng khám ở `/tinh-nang` giờ có liên kết thay cho nhãn "Trang đang soạn". Ảnh chụp màn hình vẫn là khung giữ chỗ.

Đã giải quyết (chủ dự án giải thích 2026-12-08): dữ liệu khám tách bạch theo chi nhánh, hồ sơ bệnh nhân dùng chung toàn công ty nên khám ở chi nhánh khác vẫn xem được bệnh cũ — đã ghi vào trang `nhieu-chi-nhanh` và `nexamed-full.txt`. Chủ dự án cũng xác nhận **báo cáo lãi lỗ đã có**, nên đã bỏ dòng "chưa có báo cáo lãi lỗ toàn diện" khỏi `nexamed-full.txt`, `FitCheck`, và các ô lưu ý của trang Thu ngân, Kho thuốc, Báo cáo.

## Đã làm (2026-12-08): link fanpage và icon liên hệ

Fanpage `https://www.facebook.com/nexamedcom` đã điền vào `CONTACT.facebook`. Icon Zalo và Facebook theo mockup C (nút viên ở chân trang) cộng D (hai nút nổi sát mép phải), màu theo bảng màu site. Component: `SocialIcon.astro`, `FloatingContact.astro`, `Footer.astro`. **Chưa commit** (nhánh `feat/fanpage-link`). Chữ "Zalo" vẽ bằng chữ vì chưa có file logo chính thức.

## Bản xem thử GitHub Pages (D-55)

Đã viết workflow `.github/workflows/deploy.yml` và hàm `withBase()`; đã kiểm bằng trình duyệt thật dưới `/webnexa/`. **Đã chạy ngày 2026-12-04** sau khi push `45b246c` lên `main` và đặt Source = **GitHub Actions**; địa chỉ `https://phanuy261991-hash.github.io/webnexa/` trả 200. Mỗi lần push `main` là tự đăng lại. Bản xem thử có `noindex`; không bỏ `PUBLIC_NOINDEX` khỏi workflow khi chưa có dữ liệu thật.

## Logo

Logo và favicon là file chính thức từ `C:\Users\Administrator\My Drive\NEXA-Med_Logo-Final_v3\NEXA-Med_Logo-Final_v1` (ngoài repo). Bản ngang có kèm dòng slogan nhỏ vì thư mục không có bản ngang không slogan. Còn dùng được: `Facebook-Avatar` (cho fanpage) và `Logo-Circle` PNG (có thể làm `apple-touch-icon` và `og-default.png`). Khi cần ảnh chia sẻ `og-default.png` nên lấy từ bộ này, không tự vẽ.

## Đang chờ người dùng

Chi tiết ở [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md), các mục P1:

1. **Ba vùng dữ liệu mẫu** (nhãn cam trên trang, `TODO` trong mã): trích dẫn phòng khám pilot, bảng giá thật, pháp nhân và email. **Không đưa trang lên mạng khi chưa có.**
2. **Sáu ảnh chụp màn hình** từ bản demo 0.9.7 (dữ liệu demo chưa có dòng thuốc trong đơn, phải nhập mẫu trước khi chụp bước 04; không để dữ liệu bệnh nhân thật).
3. Ảnh chia sẻ `public/og-default.png` (1200×630). Link fanpage Facebook đã có (2026-12-08).

## Việc tiếp theo

1. Khi có ảnh: thay sáu khung giữ chỗ, dùng `astro:assets` để tối ưu và có `width` `height`.
2. Hỏi người dùng các mục P2 trong OPEN_QUESTIONS (ba trang phụ, form liên hệ, nơi deploy).
3. Khi đủ dữ liệu thật: đặt `isPlaceholder: false` ở ba vùng, deploy, gửi sitemap lên Google Search Console.

## Rủi ro

- **Astro tĩnh không chạy được admin CMS.** Nếu sau này cần người không biết code đăng bài: thêm SSR vào Astro, dùng CMS ngoài như Decap (lưu bài vào git, miễn phí), hoặc dựng app riêng. Ghi ở D-51.
- `lastmod` trong sitemap hiện đặt bằng **thời điểm build** cho mọi trang, nên mọi URL đều báo vừa sửa. Nên đổi sang ngày thật của bài (`updatedDate` hoặc `pubDate`) trước khi lên mạng; chưa làm vì ngoài phạm vi được yêu cầu.
- TypeScript phải giữ `~6.0.3`; `@astrojs/check` chưa hỗ trợ TS 7.
- Schema bài viết ép đủ trường SEO, thiếu là build lỗi. Đây là chủ ý.
- Giá trong trang và `nexamed-full.txt` đang là **giá giả định**. `nexamed-full.txt` ghi rõ điều này, nhưng phải sửa cùng lúc khi có giá thật.
- Nếu người dùng muốn quay lại website NEXA Solution (D-50 chỉ tạm dừng), lấy lại từ nhánh `chore/init-nextjs`. Mockup đã duyệt: https://claude.ai/artifact/2jsNas1RzZdkX2pTksGRAF

## Cấu trúc tài liệu hiện có

```
CLAUDE.md                     quy tắc làm việc, đọc đầu tiên
README.md                     cách chạy, viết bài, ba vùng mẫu
docs/CURRENT.md               file này
docs/TASK.md                  công việc theo giai đoạn
docs/DECISIONS.md             D-01 đến D-54, vì sao chọn gì
docs/OPEN_QUESTIONS.md        mục chưa chốt, cần hỏi người dùng
docs/SITEMAP.md               sơ đồ trang
docs/SEO.md                   quy tắc SEO và checklist kiểm tra
docs/DESIGN_PRINCIPLES.md     nguyên tắc thiết kế, CSS ba tầng
docs/CODING_STANDARDS.md      quy ước đặt tên, xử lý lỗi
docs/CHANGELOG.md             lịch sử theo ngày
docs/reference/               brief và mockup gốc
```

`DECISIONS.md` và `CHANGELOG.md` còn chứa nhiều mục của hướng Next.js cũ; chúng là lịch sử nên giữ nguyên, quyết định nào bị thay thế đã ghi rõ ở D-50 đến D-54.
