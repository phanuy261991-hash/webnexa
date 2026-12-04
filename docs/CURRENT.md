# CURRENT: Trạng thái hiện tại

Cập nhật lần cuối: 2026-12-04 (kết thúc phiên 2)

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

## Đang chờ duyệt: mockup các trang tính năng

Người dùng muốn mỗi chức năng phổ biến là một landing page. Đã chốt (2026-12-04): làm thử **3 trang** (Đặt lịch và tiếp nhận, Khám bệnh và bệnh án điện tử, Kho thuốc và vật tư); cấu trúc `/tinh-nang` (trang tổng hợp) + `/tinh-nang/<tên>`; menu "Tính năng" bấm vào trang tổng hợp, không xổ danh sách. Mockup (trang tổng hợp, landing Kho thuốc, bản điện thoại): https://claude.ai/artifact/VwMf76ds4Y4a5FRJrqgcsP . Người dùng đã **duyệt** mockup này (2026-12-04, sau khi dải bước đổi sang thẻ nổi) nhưng yêu cầu **tạm chưa code**. Nội dung chỉ lấy từ `public/nexamed-full.txt`; ảnh chụp màn hình chưa có nên dùng khung giữ chỗ.

## Bản xem thử GitHub Pages (D-55)

Đã viết workflow `.github/workflows/deploy.yml` và hàm `withBase()`; đã kiểm bằng trình duyệt thật dưới `/webnexa/`. **Đã chạy ngày 2026-12-04** sau khi push `45b246c` lên `main` và đặt Source = **GitHub Actions**; địa chỉ `https://phanuy261991-hash.github.io/webnexa/` trả 200. Mỗi lần push `main` là tự đăng lại. Bản xem thử có `noindex`; không bỏ `PUBLIC_NOINDEX` khỏi workflow khi chưa có dữ liệu thật.

## Logo

Logo và favicon là file chính thức từ `C:\Users\Administrator\My Drive\NEXA-Med_Logo-Final_v3\NEXA-Med_Logo-Final_v1` (ngoài repo). Bản ngang có kèm dòng slogan nhỏ vì thư mục không có bản ngang không slogan. Còn dùng được: `Facebook-Avatar` (cho fanpage) và `Logo-Circle` PNG (có thể làm `apple-touch-icon` và `og-default.png`). Khi cần ảnh chia sẻ `og-default.png` nên lấy từ bộ này, không tự vẽ.

## Đang chờ người dùng

Chi tiết ở [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md), các mục P1:

1. **Ba vùng dữ liệu mẫu** (nhãn cam trên trang, `TODO` trong mã): trích dẫn phòng khám pilot, bảng giá thật, pháp nhân và email. **Không đưa trang lên mạng khi chưa có.**
2. **Sáu ảnh chụp màn hình** từ bản demo 0.9.7 (dữ liệu demo chưa có dòng thuốc trong đơn, phải nhập mẫu trước khi chụp bước 04; không để dữ liệu bệnh nhân thật).
3. Ảnh chia sẻ `public/og-default.png` (1200×630), link fanpage Facebook thật.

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

## Đang chờ duyệt: mockup trang Về chúng tôi

Người dùng (2026-12-04) muốn bỏ khối "Về chúng tôi" khỏi trang chủ và đưa thành trang riêng `/ve-chung-toi`: giới thiệu công ty, sứ mệnh, tầm nhìn, lịch sử phát triển, liên hệ, cùng dải con số chạy khi tải trang. Người dùng đã **bỏ** hai khối đội ngũ và đối tác/khách hàng khỏi mockup (2026-12-04); dải con số và cụm sứ mệnh được thiết kế lại hai lần theo góp ý (khối con số nền xanh đậm có vạch tiến trình, sứ mệnh và tầm nhìn là hai tấm đối xứng chữ nhẹ, từ khoá nhấn). Mockup (bảng 4 và 5 trong cùng artifact, bản máy tính và 390px): https://claude.ai/artifact/VwMf76ds4Y4a5FRJrqgcsP . Thiết kế theo gợi ý của skill ui-ux-pro-max: kiểu Soft UI, dải con số đè lên đáy hero (bằng chứng đặt ngay sau hero), mọi biểu tượng là SVG nét 2px. **Chưa viết code** cho tới khi người dùng duyệt (D-41).

Điểm cần lưu ý khi code:
- Mọi mục có nhãn cam "Mẫu" (con số, mốc lịch sử, pháp nhân, email, địa chỉ, giờ hỗ trợ, câu chữ sứ mệnh/tầm nhìn) là dữ liệu chưa có thật; phải giữ nhãn và cờ `isPlaceholder` cho tới khi có số thật. Không tự bịa.
- Số chạy khi tải: chữ số nằm sẵn trong HTML; hiệu ứng chạy bằng CSS `@property` (đã thử trên Chromium, chạy đúng từ 0 đến đích) và dừng khi `prefers-reduced-motion`. Trình duyệt không hỗ trợ `@property` thì thấy số đích ngay, không hỏng. Chưa chốt: dùng CSS này hay IntersectionObserver (chạy khi cuộn tới).
- Menu: mục "Về chúng tôi" trỏ tới `/ve-chung-toi` thay cho `/#congty`; xoá `About.astro` khỏi `src/pages/index.astro`; thêm vào `docs/SITEMAP.md`; cập nhật `COMPANY`/`CONTACT` trong `src/consts.ts`.
