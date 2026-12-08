# Changelog

Ghi lại mọi thay đổi của dự án, mới nhất ở trên. Mỗi mục gồm ngày, thay đổi, file bị ảnh hưởng. Thay đổi lớn về hướng đi cũng ghi trong [DECISIONS.md](DECISIONS.md).

## 2026-11-28: Phiên 1 (tiếp), khởi tạo mã nguồn Next.js

### Added
- Dự án Next.js 16.4.6 + React 19.3.1 + TypeScript 6.0.3 strict, Tailwind 4.3.5, pnpm (D-28). Cấu hình: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.prettierrc.json`, `.prettierignore`, `.nvmrc`.
- i18n next-intl: `src/i18n/{routing,navigation,request}.ts`, `src/proxy.ts` (Next 16 dùng `proxy.ts` thay `middleware.ts`), `messages/{vi,en}.json`, route `src/app/[locale]/{layout,page}.tsx`.
- CSS 3 tầng `src/styles/{tokens,base,components}.css` (D-32); xóa thang màu/bóng/blur mặc định của Tailwind nên class xám và bóng mờ không còn tồn tại. Màu hiện là giá trị TẠM (Q-15).
- ESLint chặn: `any`, `@ts-ignore`, `console.log`, `style={{}}`, class xám/blur/bóng mờ, giá trị tùy ý `bg-[#...]` (D-31, D-32). Đã kiểm chứng bằng file vi phạm thử.
- Nền SEO: `src/lib/seo.ts` (`buildMetadata`, hreflang), `src/app/{sitemap,robots}.ts`, `src/components/seo/json-ld.tsx`.
- Bảo mật env: `src/lib/env.ts` (chỉ `NEXT_PUBLIC_*`) và `src/lib/env.server.ts` (`server-only` + Zod); `.dockerignore`; `.gitignore` bổ sung khóa, chứng chỉ, bản sao lưu (D-35).
- Test: Vitest (`tests/unit`, 6 test) và Playwright (`tests/e2e`, 8 test) — tất cả đều qua. Husky + lint-staged + commitlint.
- `docker-compose.yml` (Postgres 18, bind `127.0.0.1`), `drizzle.config.ts`, script `db:generate`/`db:migrate`/`db:studio`.
- Tài liệu mới: `DESIGN_PRINCIPLES.md` (D-31, D-32), `SEO.md` (D-33), `PERFORMANCE.md` (D-34), `SECURITY.md` (D-35), `LANDING_PAGE_BLUEPRINT.md` (D-38).
- `AGENTS.md` ở gốc do `next dev` tự sinh; giữ nguyên, không sửa tay.

### Changed
- `CLAUDE.md`: thay "(chưa chốt version)" bằng version thật; thêm ràng buộc Giao diện, SEO, Hiệu suất; viết lại mục Bảo mật.
- Chốt phương án A đầy đủ (D-36); PRD 01, 02, 03, 05 bổ sung yêu cầu landing page, danh mục bài viết, trình soạn thảo và bộ kiểm tra SEO.
- Không dùng component sinh bởi `shadcn init` vì vi phạm nguyên tắc thiết kế (D-37).

- Remote `origin` trỏ tới GitHub (repo private); đã push `main` và `chore/init-nextjs` (D-39).

### Fixed
- Test e2e đường dẫn `/`: next-intl chuyển theo ngôn ngữ trình duyệt, không luôn về `/vi`. Test viết lại cho đúng hành vi thật; cần quyết định giữ hay đổi (Q-26).

## 2026-12-08 (tiếp 5): Link fanpage Facebook, icon Zalo và Facebook

- `src/consts.ts`: `CONTACT.facebook` từ `#` thành `https://www.facebook.com/nexamedcom` (người dùng cung cấp). Chân trang tự dùng link mới.
- `public/nexamed-full.txt` mục 10: thêm dòng fanpage.
- `docs/OPEN_QUESTIONS.md`: N-06 chuyển sang "Đã chốt".

### Added (mockup C + D người dùng duyệt)
- `src/components/SocialIcon.astro`: icon Zalo (chữ "Zalo") và Facebook (chữ f), vòng tròn, màu qua `--icon-bg` và `--icon-fg`, cỡ qua `--icon-size`. Dùng màu bảng màu site, không dùng xanh thương hiệu của hai bên (người dùng chọn lại bản đầu sau khi xem thử màu thật).
- Chân trang (`Footer.astro`): hai nút viên bo tròn "Zalo" và "Facebook" dưới khẩu hiệu, icon mint chữ ink, cao 44px, mở tab mới. Bỏ hai dòng chữ "Nhắn tin Zalo" và "Fanpage Facebook" khỏi cột Liên hệ.
- `src/components/FloatingContact.astro` (gắn ở `BaseLayout`): hai nút nổi sát mép phải, Zalo teal và Facebook ink, 52px (46px trên điện thoại, xuống góc phải dưới), nhãn hiện khi rê chuột hoặc dùng bàn phím, ẩn khi chân trang hiện ra, tắt chuyển động khi giảm chuyển động, ẩn khi in.
- Đã kiểm: lint, check, build sạch; không cuộn ngang, không lỗi console ở 360 và 1440px; nút cao tối thiểu 44px; nút nổi ẩn đúng khi cuộn tới chân trang.

## 2026-12-08 (tiếp 4): Xoá mọi chỗ hiện số phiên bản (D-60)

### Removed
- Số phiên bản ở: chân trang (`Footer`), khối "Hiện trạng" (`DataSafety`), tiêu đề `Notice`, hỏi đáp `Faq`, mốc 2026 (`AboutTimeline`), nhãn khung ảnh ở `Hero` và `features.ts`, bài blog hồ sơ bệnh án, `nexamed-full.txt` (dòng đầu và mục 4).
- `softwareVersion` trong JSON-LD (`Seo`, trang chủ, trang tính năng) và hằng `SITE.version` trong `src/consts.ts`.
- Câu hỏi "Phần mềm đang ở phiên bản nào…" đổi thành "Phần mềm đã có phòng khám nào dùng chưa?", bỏ ý "Bản 1.0.0 sẽ chốt sau giai đoạn này".
- Giữ nguyên "Cập nhật phiên bản" là tên một chức năng, không phải số phiên bản. Hướng dẫn chụp ảnh ở `docs/`, `README.md` vẫn ghi bản demo 0.9.7 vì là việc nội bộ, không hiện trên trang.
- Kiểm: lint, check, build sạch; HTML trong `dist/` không còn `0.9.`, `softwareVersion` hay "Phiên bản".

## 2026-12-08 (tiếp 3): Sáu trang tính năng còn thiếu, số danh mục dùng chung

### Added
- Sáu trang `/tinh-nang/{can-lam-sang,ke-don-dieu-tri,thu-ngan-so-quy,lich-lam-viec,nhieu-chi-nhanh,bao-cao}` trong `src/data/features.ts`. Mỗi trang: bốn bước, khối "Điểm nổi bật", lưu ý chưa làm, hỏi đáp kèm "có trong gói nào". Nguồn: `docs/PRICING.md` và `public/nexamed-full.txt`.
- `public/nexamed-full.txt` mục 3: thêm dòng "Danh mục dùng chung" liệt kê 15 danh mục.

### Changed
- `KeyNumbers.astro`: hàng "5 bước" thành **15 danh mục** "dùng chung, chọn sẵn khi nhập liệu" theo yêu cầu người dùng. 15 là số mục trên trang "Danh mục dùng chung" của NEXAMed (`CatalogAdminPage`), đếm từ mã nguồn bản 0.9.9, trong khi trang web đang ghi bản 0.9.7: nên kiểm lại khi cập nhật bản.
- `/tinh-nang`: ba bước cuối của luồng khám có liên kết sang trang riêng.

- Trang `nhieu-chi-nhanh` và `nexamed-full.txt` mục 3: ghi rõ dữ liệu khám tách theo chi nhánh, hồ sơ bệnh nhân dùng chung (chủ dự án xác nhận ngày 2026-12-08).

- Báo cáo lãi lỗ: chủ dự án xác nhận đã có (2026-12-08). Bỏ "báo cáo lãi lỗ toàn diện" khỏi danh sách chưa làm ở `nexamed-full.txt` (mục 4 và 7), `FitCheck.astro`, ô lưu ý trang Thu ngân, Kho thuốc, Báo cáo; thêm vào trang Báo cáo, mục 3 `nexamed-full.txt` và `PRICING.md`.

### Removed
- `src/components/feature/Upcoming.astro` và mảng `upcoming` (không còn phần nào chưa có trang).

### Đã kiểm
- lint, check, build sạch (18 trang). Mỗi trang đúng một `<h1>`, canonical đúng, vào sitemap, mô tả meta ≤ 153 ký tự. Không cuộn ngang và không lỗi console ở 360 và 1440px. Đã xem ảnh chụp trang Thu ngân và sổ quỹ (1440px) và hàng số mới.

## 2026-12-08 (tiếp 2): Dải con số trên trang chủ và hỗ trợ 24/7

### Added
- `src/components/home/KeyNumbers.astro`, chèn giữa `Hero` và `PainPoints`. Theo mockup F người dùng chọn trong năm hướng (A–F): con số lớn **15.844** mã ICD-10 có vệt mint và con dấu "Chuẩn Bộ Y tế", bên phải bốn hàng **5 bước**, **12 tháng**, **8 nhóm**, **24/7 hỗ trợ**. Chữ số nằm sẵn trong HTML, script IntersectionObserver cho số chạy từ 0 (1,6 giây, ease-out), bỏ qua khi `prefers-reduced-motion`; `24/7` đứng yên vì không đếm được; có `<span class="sr">` cho trình đọc màn hình. Hai cột trên 860px, một cột dưới đó.
- Nguồn số: 15.844 là số mã ICD-10 (Chương I–XXII) trong tài liệu và dữ liệu seed của NEXAMed; 5 bước là luồng khám ở `VisitFlow`; 8 nhóm là NEXA Core ở `docs/PRICING.md`; 12 tháng là thời gian hỗ trợ và cập nhật đã gồm trong giá; 24/7 do chủ dự án xác nhận ngày 2026-12-08.

### Changed
- `TrialCta.astro`: "trong giờ làm việc" thành "hỗ trợ 24/7" cho khớp.
- `AboutContact.astro`: dòng "Giờ hỗ trợ" từ "chưa chốt" thành "24/7 qua hotline và Zalo".
- `public/nexamed-full.txt` mục 10: thêm dòng giờ hỗ trợ 24/7.

### Changed (theo yêu cầu người dùng, cùng ngày)
- Hình thức bán đổi thành **"Mua bản quyền sử dụng"** (cho khớp pháp lý), thay "Mua đứt" và "mua bản quyền": `Deployment.astro`, `Faq.astro`, `src/data/pricing.ts`, `src/pages/bang-gia.astro` (mô tả meta rút còn dưới 160 ký tự), `public/nexamed-full.txt`, `docs/PRICING.md`. Các mục lịch sử trong CHANGELOG và DECISIONS giữ nguyên.
- `Footer.astro`: liên kết cao tối thiểu 44px (`inline-flex`, `min-height: 44px`), bỏ margin dưới của `li`. Đóng T-277.

### Đã kiểm
- lint, check 0 lỗi, build sạch. Không cuộn ngang ở 360, 390, 768, 1024, 1440px. Lighthouse mobile: Performance 99, Accessibility 100, SEO 100, CLS 0.

## 2026-12-08 (tiếp): Gỡ khai báo giá khỏi JSON-LD trang chủ

### Removed
- Khối `offers` (giá 25.000.000 đ) trong JSON-LD `SoftwareApplication` của `src/pages/index.astro`. Đó là số giả định và trang chủ không còn bảng giá; khai giá cho Google khi chưa có giá thật là sai. Giá nay chỉ nằm ở `/bang-gia`, có nhãn "Mẫu". Khi có giá thật, cân nhắc khai lại `Offer` ở `/bang-gia`, không ở trang chủ.
- HTML build của trang chủ không còn chuỗi `Offer` hay `25000000`; `SoftwareApplication` và `FAQPage` vẫn còn.

## 2026-12-08: Code trang bảng giá `/bang-gia` (D-59)

### Added
- Trang `src/pages/bang-gia.astro` theo mockup đã duyệt: đầu trang nền đậm kèm thẻ "Giá đã gồm", ba thẻ gói, khối NEXA Core, bảng so sánh, mục bật thêm, ba cách cài, hỏi đáp về giá (dùng lại `FaqList`). JSON-LD chỉ có `BreadcrumbList` và `FAQPage`, không khai `Offer` vì giá còn là số giả định.
- Component `src/components/pricing/`: `Mark`, `PlanCards`, `CoreBlock`, `CompareTable`, `AddOnList`, `DeployOptions`. Ba nút của ba thẻ gói thẳng hàng dưới đáy; bảng so sánh dưới 860px tách thành ba khối xếp dọc theo gói, không cuộn ngang.
- `priceIncludes` trong `src/data/pricing.ts`.

### Changed
- Gỡ `src/components/home/Pricing.astro` và thẻ `<Pricing />` khỏi trang chủ.
- Năm liên kết `/#gia` đổi sang `/bang-gia`: `src/consts.ts` (NAV), `Footer.astro`, `404.astro`, `tinh-nang/index.astro`, nút "Xem bảng giá" của `TrialCta.astro` (nay bọc `withBase`).
- `public/nexamed-full.txt` mục 9 viết lại theo ba gói; bỏ "Thêm chi nhánh 8.000.000 đ" và "3.000.000 đ/năm" vì không còn trên trang. Vẫn ghi rõ giá là giả định.
- `docs/SITEMAP.md`: `/bang-gia` sang `[x]`.

### Đã kiểm
- `pnpm lint`, `pnpm check` sạch; `pnpm build` ra 12 trang. Canonical và `og:url` là `https://nexamed.vn/bang-gia`, có trong sitemap, một `<h1>`, không có `Offer`/`Product`.
- Ảnh chụp thật ở 360, 390, 768, 1024, 1440px: không cuộn ngang, không lỗi console.
- Lighthouse mobile `/bang-gia` (đo 3 lần bằng `npx lighthouse`): Performance 99–100, Accessibility 100, Best Practices 100, SEO 100, TBT 0 ms, LCP ~1,5 s.
- Mọi liên kết trong trang trả 200; build với `BASE_PATH=/webnexa` thì mọi liên kết nội bộ và canonical đều có tiền tố `/webnexa`.
- Sửa sau khi xem ảnh 390px: hai nút ở đầu trang xếp dọc, rộng bằng nhau.
- Còn lại, có từ trước và ngoài phạm vi: liên kết trong chân trang cao 18px, dưới mức 44px của CLAUDE.md, ở mọi trang.

## 2026-12-07 (tiếp): Chốt cách chia gói, bắt đầu trang bảng giá (D-59)

### Added
- `docs/PRICING.md` — nguồn sự thật cho cách chia gói: NEXA Core tám mục, ba gói Phòng mạch/Phòng khám/Chuỗi, chín nhóm so sánh, mục bật thêm, ba cách cài. Ghi rõ chỗ nào là ranh giới kinh doanh chứ không phải kỹ thuật.
- `src/data/pricing.ts` — dữ liệu cho trang `/bang-gia`, cờ `PRICING_IS_PLACEHOLDER`.
- `docs/handoffs/HANDOFF-BangGia-2026-12-07.md` — file chuyển phiên.

### Chưa làm
- Component, trang `/bang-gia`, gỡ `Pricing.astro` khỏi trang chủ, đổi năm liên kết `/#gia`, sửa mục 9 của `public/nexamed-full.txt`. Xem file chuyển phiên.

## 2026-12-07: Làm lại khối "Dùng thử 15 ngày" (mockup A)

### Changed
- `TrialCta.astro` viết lại theo mockup A người dùng duyệt: hai cột, tiêu đề (chữ "15 ngày" tô teal), hai nút và hotline bên trái; bên phải là thẻ trắng với bốn bước dọc có vòng số, bước cuối dấu tích. Bỏ hoạ tiết dấu cộng và đường nhịp tim, giữ một quầng sáng mint. Dưới 960px xếp một cột, nút rộng đủ hàng ở 560px. Chữ và nút giữ nguyên.
- Lighthouse trang chủ: accessibility 100; performance mobile 98, desktop 100; không cuộn ngang ở 390, 768, 1440px.

## 2026-12-05 (tiếp 2): Trang chủ chỉ còn Hero và Chân trang nền đậm (D-58)

### Changed
- `Positioning`, `Objection`, `TrialCta` chuyển từ nền đậm sang `--color-tint`: chữ đậm, hình minh hoạ và hoạ tiết đổi tông teal nhạt. `TrialCta` dùng nút chính mint và nút viền `.btn-outline-dark`.

### Added
- Biến thể nút `.btn-outline-dark` trong `src/styles/components.css`.

## 2026-12-05 (tiếp): Giảm độ tối của các băng nền đậm (D-57)

### Changed
- Hero trang chủ, `PageHero`, chân trang, băng định vị, khối phản biện, khung "Về chúng tôi" bên trái ở trang liên hệ, thẻ tầm nhìn, mốc hiện tại, khung kêu gọi cuối bài blog, thẻ "Xem toàn bộ tính năng" và thẻ nhấn ở Vấn đề, Tính năng, Bảng giá dùng `--color-band` (`#12332c`) thay `--color-ink`. Quầng sáng teal giữ như cũ. Menu nổi dùng `band` pha 7% trắng.
- Chữ phụ trên băng đậm dùng `--color-on-band`, `--color-on-band-dim`; chữ nhấn ở các khối đậm của trang trong dùng `--color-mint-soft`.
- Thử nền teal `#0A5C4C` (mockup hướng B) rồi bỏ vì người dùng thấy quá sáng.
- File: `src/styles/tokens.css`, `Hero`, `PageHero`, `Nav`, `Footer`, `Positioning`, `Objection`, `PainPoints`, `FeatureGrid`, `Pricing`, `AboutContact`, `AboutMission`, `AboutTimeline`, `MoreFeatures`, `ve-chung-toi.astro`, `blog/[...slug].astro`.

### Added
- Token `--color-band`, `--color-on-band`, `--color-on-band-dim`.

## 2026-12-05: Blog chuyển sang phần đầu nền tối

- Trang danh sách và trang bài viết dùng `PageHero` nền tối, menu tối; thẻ bài viết, khung kêu gọi cuối bài và bài liên quan đổi kiểu theo mockup đã duyệt. `PageHero` thêm `compact`, khe `meta`, khe `actions` tuỳ chọn. Lighthouse mobile 99/100/100/100.

## 2026-12-04 (tiếp 3): Lighthouse trang mới và mockup Blog nền tối

- Lighthouse mobile các trang mới đạt 100 ở hầu hết mục (một lần đo: kho-thuoc 99 Performance; trang chủ 99 và 100 giữa hai lần đo). Sửa độ tương phản số 01/02 ở khối sứ mệnh và đổi màu cứng sang token.
- Người dùng chọn đổi Blog sang đầu trang nền tối; đã dựng mockup chờ duyệt, chưa code.

## 2026-12-04 (tiếp 2): Code trang tính năng và trang Về chúng tôi

- Thêm `/tinh-nang` và ba trang con (`dat-lich-tiep-nhan`, `kham-benh`, `kho-thuoc`) theo mockup đã duyệt; dữ liệu ở `src/data/features.ts`. Mỗi trang có JSON-LD BreadcrumbList và FAQPage, mục "Điều cần biết" nêu phần chưa làm được.
- Thêm `/ve-chung-toi` (hero, dải con số chạy khi hiện ra, giới thiệu và pháp nhân, sứ mệnh và tầm nhìn, lịch sử, liên hệ); xoá `About.astro` khỏi trang chủ. Dữ liệu chưa có thật mang nhãn cam "Mẫu".
- Menu đổi: "Tính năng" → `/tinh-nang`, "Về chúng tôi" → `/ve-chung-toi`; menu đánh dấu trang đang xem (`aria-current`). Chân trang thêm "Về chúng tôi"; trang chủ có liên kết sang các trang mới; trang 404 trỏ `/tinh-nang`.
- Bỏ lời kêu gọi riêng cuối từng trang vì chân trang đã có khối kêu gọi dùng thử (tránh hai khối liền nhau).
- Kiểm tra: lint, check, build đạt; không cuộn ngang 360 đến 1440px; vùng bấm ≥44px.

## 2026-12-04 (tiếp): Mockup trang tính năng được duyệt, thêm mockup Về chúng tôi

- Người dùng duyệt mockup `/tinh-nang` (sau khi dải "Luồng khám" đổi từ ô phẳng sang thẻ nổi có số trong vòng tròn và đường nối nét đứt; áp dụng cả dải 4 bước ở trang Kho thuốc). Tạm chưa code.
- Dựng mockup trang `/ve-chung-toi` (máy tính và 390px) theo yêu cầu bỏ khối Về chúng tôi khỏi trang chủ: hero có khung cam kết cách làm, dải 4 con số chạy khi tải đè lên hero, giới thiệu và thông tin pháp nhân, sứ mệnh/tầm nhìn/giá trị, lịch sử phát triển, liên hệ. Theo góp ý: làm lại dải con số (khối xanh đậm, số lớn, vạch tiến trình) và cụm sứ mệnh/tầm nhìn; bỏ khối đội ngũ và khối đối tác/khách hàng. Mọi dữ liệu chưa có thật mang nhãn cam "Mẫu". Chưa viết code.

## 2026-12-04: Đổi hướng sang website NEXA Med bằng Astro

Người dùng cung cấp brief và mockup riêng cho NEXA Med (`docs/reference/`), chọn Astro thay Next.js và bỏ phần admin. Website NEXA Solution tạm dừng, tài liệu và mockup đã duyệt giữ trong git.

### Added
- Dự án Astro 7.4.14 + Tailwind 4.3.5, xuất HTML tĩnh, không gửi JavaScript của framework.
- Trang chủ đủ 16 section theo mockup: Hero, PainPoints, Positioning, VisitFlow, FeatureGrid, Deployment, DataSafety, Objection, FitCheck, Testimonial, TrialCta, Pricing, Faq, BlogTeaser, AskAi, About.
- **Blog**: content collection với schema Zod bắt buộc đủ trường SEO, trang danh sách, trang bài viết, bài liên quan, RSS, ba bài mẫu.
- SEO: `Seo.astro` dùng chung, sitemap tự sinh, robots.txt, canonical, Open Graph, JSON-LD `SoftwareApplication`, `FAQPage`, `BlogPosting`, `BreadcrumbList`.
- `public/nexamed-full.txt`: tài liệu đầy đủ cho khối Hỏi AI, nêu rõ cả những gì phần mềm chưa làm.
- `docs/reference/`: brief và mockup gốc đã duyệt.

### Changed
- `docs/SITEMAP.md` viết lại cho nexamed.vn; sitemap kỹ thuật nay tự sinh khi build, không viết tay.
- `README.md` viết lại: cách chạy, cách viết bài mới, ba vùng dữ liệu mẫu phải thay trước khi lên mạng.
- Bảng màu theo brief, giữ phông Be Vietnam Pro thay cho Geist (D-54).
- ESLint, Prettier, lint-staged chuyển sang cấu hình cho Astro.

### Removed
- Next.js, next-intl, Drizzle, Postgres, docker-compose, Vitest, cấu hình i18n song ngữ.

### Đã kiểm chứng
- `pnpm build`: 5 trang tĩnh. `pnpm lint`: sạch. `astro check`: 0 lỗi, 0 cảnh báo.
- Ảnh chụp thật qua máy chủ preview ở 390px, 768px, 1440px: không cuộn ngang, phông tải đúng, không lỗi console.
- `dist/sitemap-0.xml`: đủ 5 URL.

### Sửa lỗi SEO sau kiểm tra HTML build (cùng ngày)
- **Canonical và `og:url` có đuôi `.html`** (`/blog.html`) trong khi sitemap và liên kết nội bộ dùng `/blog`. Nguyên nhân: `build.format: "file"` làm `Astro.url.pathname` có `.html`. Sửa bằng `cleanPath()` trong `Seo.astro`. Đã ghi vào bộ nhớ dự án và [SEO.md](SEO.md) mục 3, 6.
- Thêm `src/pages/404.astro` (`noindex`, dẫn về các phần chính và bài mới nhất); loại `/404` khỏi sitemap.
- Sitemap có `lastmod` cho từng URL.
- `docs/SEO.md` viết lại cho Astro, có checklist kiểm sau mỗi lần build.
- `docs/CODING_STANDARDS.md` và `docs/DESIGN_PRINCIPLES.md` bỏ phần của Next.js, admin, shadcn, `font-mono`.
- `CLAUDE.md`: bỏ liên kết tới tài liệu đã xoá.

### Lighthouse và responsive (cùng ngày, buổi chiều)
- Lighthouse mobile (Lighthouse 13.7, bản `pnpm preview`): trang chủ, `/blog` và một bài đều **Performance 100, SEO 100, Best Practices 100**; Accessibility 100 ở blog và bài, 95 ở trang chủ. LCP 1,5 giây, CLS 0, TBT 0 ms.
- Sửa Accessibility trang chủ: liên kết hotline trong đoạn chữ ở khối Hỏi AI thiếu gạch chân (`AskAi.astro`).
- Kiểm 11 cỡ màn hình (320, 360, 390, 414, 600, 768, 820, 1024, 1280, 1440, 1920) trên 4 trang: **không cuộn ngang ở cỡ nào**.
- Sửa vùng bấm dưới 44px: logo, mục menu ngang, "Xem tất cả bài viết", breadcrumb ở blog. Sau sửa, đo lại không còn vùng bấm nào dưới 44px.
- Bỏ dòng huy hiệu `Đang chạy thật tại phòng khám · bản 0.9.7` ở đầu Hero theo yêu cầu người dùng (gồm cả CSS `.badge`). Thông tin phiên bản vẫn còn ở phần Về chúng tôi và Hỏi đáp.

- **Logo chính thức** thay logo tạm tự dựng (vòng tròn chữ N+): lấy từ bộ `NEXA-Med_Logo-Final_v3` (bản ngang `Logo-Slogan-Horizontal-Transparent` và `-Transparent-White`), đặt ở `src/assets/logo/`, dùng qua `Logo.astro` ở Nav và Footer. Nét vẽ giữ nguyên; chỉ cắt khối `<metadata>` c2pa nhúng trong file (giảm ~8 KB, không đổi hình).
- **Icon tab trình duyệt** (`public/favicon.svg`) thay bằng `Logo-Circle-Dark_v1.svg` chính thức.
- **Logo menu bỏ dòng slogan** (quá nhỏ, khó đọc); giữ ô logo và chữ NEXA Med chính thức, căn chữ giữa theo chiều dọc. File giảm từ 31 KB còn 4 KB.
- **Đầu trang chủ dễ đọc hơn:** chữ phụ chuyển từ xám `#a9b4b0` sang mint nhạt `#9fe3ce` (tương phản 9,6–10,8:1), chữ ghi chú sáng hơn, quầng sáng đổi sang nền chuyển sắc tròn thay cho `filter: blur` (nhẹ hơn khi vẽ), hoạ tiết dấu cộng nhạt bớt.
- **Nút CTA nổi hơn:** nút chính lớn hơn (52px), chữ đậm, có vành và quầng sáng mint; nút viền sáng rõ hơn.
- **Menu dính trên đầu khi cuộn** (`position: sticky`), nền đặc để đọc được trên cả vùng tối và sáng. Menu chuyển sang nút mở ở ≤1080px (đúng `DESIGN_PRINCIPLES`, trước đó là 940px). `scroll-padding-top` để tiêu đề không bị menu che khi bấm liên kết `#`. Menu nay nằm ở `BaseLayout`, không còn nằm trong `Hero`.
- **Đưa lên GitHub:** theo yêu cầu trực tiếp của người dùng, đã push `feat/nexamed-astro` và đẩy `main` tiến thẳng tới `995a053` (ngoại lệ một lần so với quy tắc không push thẳng `main`). Không force-push.

- **Bản xem thử GitHub Pages:** thêm `.github/workflows/deploy.yml`, `src/lib/url.ts` (`withBase`, `withBaseInHtml`), `src/pages/robots.txt.ts` (thay `public/robots.txt`); `astro.config.mjs` đọc `SITE_URL`, `BASE_PATH`; `Seo.astro` thêm `noindex` theo `PUBLIC_NOINDEX`. Đã kiểm cả hai chế độ: bản `nexamed.vn` không đổi, bản xem thử không còn liên kết thiếu `/webnexa`, chạy thật bằng trình duyệt không lỗi 404.
- **Sửa lỗi cũ:** liên kết trong RSS có dấu `/` cuối, lệch canonical và sitemap; đã đặt `trailingSlash: false`.

### Removed (tài liệu của hướng cũ)
- `docs/PRD/*`, `ADMIN_CMS`, `DATABASE`, `I18N`, `LANDING_PAGE_BLUEPRINT`, `ARCHITECTURE`, `PLAN`, `SECURITY`, `PERFORMANCE`. Lấy lại từ nhánh `chore/init-nextjs` nếu cần.
- Số trang build nay là 6 (thêm 404); `dist/sitemap-0.xml` có 5 URL vì 404 bị loại.
## 2026-11-28: Phiên 1 (tiếp), sơ đồ trang và mockup

### Added
- `docs/SITEMAP.md`: sơ đồ trang đã được duyệt (D-42), bảng đường dẫn hai ngôn ngữ (D-43).
- Mockup trang chủ và trang liên hệ (bản v3): https://claude.ai/artifact/2jsNas1RzZdkX2pTksGRAF — mega menu bốn nhóm, hero nền tối có quầng sáng và panel nghiêng 3D, dải khách hàng chạy ngang, bento, quy trình triển khai, FAQ, form có kiểm tra khi rời ô.
- Bộ nhớ dự án: quy tắc dựng mockup trước khi code.

### Changed
- Chốt: sơ đồ trang (D-42), đường dẫn dịch theo ngôn ngữ (D-43), đối tượng NEXA Med là phòng khám đa khoa / phòng mạch tư / phòng khám chuyên khoa (D-44).
- Token lấy từ design system "NEXA Med" của người dùng (D-45): Clinical Teal `#0E7C66`, Charcoal Ink `#1C1F1E`, font Geist; cập nhật `src/styles/tokens.css`.
- Bắt buộc dựng mockup cho người dùng duyệt trước khi code giao diện (D-41); đổi thứ tự giai đoạn, NEXA Med lùi sang giai đoạn 1b (D-40).
- Responsive thành ràng buộc bắt buộc với breakpoint 1080/900/720/560/380 (D-46).
- **D-47 thay thế D-31**: gỡ lệnh cấm xám, bóng, blur, gradient. Ràng buộc còn lại là không trông như mẫu AI sinh ra. Viết lại `docs/DESIGN_PRINCIPLES.md`, gỡ các rule ESLint tương ứng, thêm token gradient và bóng nhiều tầng.

## 2026-11-28: Phiên 1 (tiếp), chốt đợt P1 và khởi tạo git

### Changed
- Chốt chính sách version (D-21), Vitest + Playwright (D-22), quy ước đặt tên và comment tiếng Việt (D-23), dùng git (D-24); cập nhật `DECISIONS.md`, `OPEN_QUESTIONS.md` (bỏ Q-02, Q-04; Q-01 và Q-21 còn phần dang dở), `CODING_STANDARDS.md`, `CLAUDE.md`, `TASK.md`.
- `git init` nhánh `main`, chưa có remote; commit đầu chứa khung dự án và tài liệu.
- Thêm vào `CLAUDE.md` quy ước chuyển phiên: danh sách file phải cập nhật trước khi kết thúc phiên và quy tắc ghi (D-25).
- Chốt Q-03 (script DB, D-26) và Q-21 phần quy trình (GitHub + nhánh `main`/tính năng, D-27); cập nhật `DECISIONS.md`, `OPEN_QUESTIONS.md` (bỏ Q-03; Q-21 chỉ còn chờ URL repo), `DATABASE.md`, `CLAUDE.md` (Dev Commands, quy trình git), `TASK.md` (thêm T-012, T-013).

## 2026-11-28: Phiên 1, khởi tạo tài liệu dự án

Chưa có mã nguồn. Chỉ có tài liệu định hướng.

### Added
- `CLAUDE.md`: index kỹ thuật cho agent, khung 6 phần, dưới 150 dòng.
- `README.md`: giới thiệu dự án cho người, bản đồ tài liệu.
- `docs/PLAN.md`: lộ trình 8 giai đoạn (0 đến 7).
- `docs/TASK.md`: danh sách công việc theo giai đoạn.
- `docs/CURRENT.md`: trạng thái hiện tại để chuyển phiên (thay HANDOFF.md).
- `docs/CHANGELOG.md`: file này.
- `docs/DECISIONS.md`: nhật ký quyết định D-01 đến D-20.
- `docs/OPEN_QUESTIONS.md`: mục chưa chốt Q-01 đến Q-21.
- `docs/PRD/01` đến `06`: Public-Site, Blog, Contact-Leads, Authentication, Admin-Content, Admin-Leads-Users.
- `docs/ARCHITECTURE.md`, `ADMIN_CMS.md`, `DATABASE.md`, `I18N.md`, `CODING_STANDARDS.md`: quy tắc kỹ thuật chi tiết.
- Khung thư mục mã nguồn theo kiến trúc feature-based: `src/app`, `src/features/{blog,leads,products,auth}/{components,actions,queries,schemas}`, `src/components/{ui,layout}`, `src/lib`, `src/i18n`, `src/db/{schema,migrations}`, `messages/`, `public/` (mỗi thư mục có `.gitkeep`).
- File cấu hình gốc: `.gitignore`, `.gitattributes` (ép LF), `.editorconfig`, `.env.example` (chỉ tên biến, không có giá trị thật).

### Changed
- Đổi tên `Claude.md` (rỗng, có sẵn) thành `CLAUDE.md`, viết hoa để khớp quy ước và hệ thống file phân biệt chữ hoa/thường trên VPS Linux.
- Chốt thêm và cập nhật tài liệu: ISR (D-16), quyền editor (D-17), sửa nội dung sản phẩm theo section cố định (D-18), ESLint + Prettier (D-19).
- Tái cấu trúc tài liệu theo mẫu người dùng cung cấp và quy định mọi tài liệu nằm trong `docs/` (D-20): chuyển file từ `.claude/docs/` sang `docs/`, đổi tên viết hoa, xóa thư mục `.claude/`; `HANDOFF.md` đổi thành `docs/CURRENT.md`.

### Chưa làm
- Chưa khởi tạo Next.js, chưa có `package.json`, chưa có git repository.
