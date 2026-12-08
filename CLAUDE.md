# CLAUDE.md

## 1. Project Overview

Website giới thiệu **NEXA Med** — phần mềm quản lý phòng khám do NEXA Solution phát triển. Tên miền dự kiến `nexamed.vn`.
Trang thuần tĩnh, chỉ tiếng Việt: một trang chủ dài gồm 16 section, cộng blog bằng Markdown trong repo.
Khách truy cập đọc nội dung, xem bảng giá, rồi liên hệ qua Zalo hoặc hotline. Không có đăng nhập, không có cơ sở dữ liệu.

> Đổi hướng 2026-12-04 (D-50 đến D-54): trước đó là website công ty NEXA Solution dùng Next.js. Hướng cũ tạm dừng, tài liệu và mockup giữ ở nhánh `chore/init-nextjs`.

## 2. Tech Stack

- Node.js ≥ 22.23.4, package manager **pnpm 9.15.9** (cấm npm/yarn, chỉ commit `pnpm-lock.yaml`)
- **Astro 7.4.14**, `output: "static"` — xuất HTML tĩnh, không gửi JavaScript của framework xuống trình duyệt
- Tailwind CSS 4.3.5 qua `@tailwindcss/vite`
- TypeScript **~6.0.3** — không nâng lên 7 vì `@astrojs/check` chưa hỗ trợ
- `@astrojs/sitemap` 3.7.7, `@astrojs/rss` 4.0.14, Zod 4.6.7 (schema bài viết)
- Phông **Be Vietnam Pro** (Google Fonts), không dùng phông mono
- ESLint 10 + typescript-eslint + eslint-plugin-astro, Prettier 3 + prettier-plugin-astro
- Playwright 1.65.2 (chụp ảnh kiểm tra giao diện), Husky + lint-staged + commitlint
- **Không có**: React, database, admin, i18n, SSR

## 3. Dev Commands

```bash
pnpm install
pnpm dev        # máy chủ phát triển
pnpm build      # xuất HTML tĩnh vào dist/
pnpm preview    # xem thử bản đã build
pnpm lint       # ESLint
pnpm check      # astro check, kiểm tra kiểu dữ liệu
pnpm format     # Prettier
```

Kiểm tra giao diện bằng ảnh chụp thật: chạy `pnpm preview` rồi dùng Playwright chụp qua `http://localhost:4321`. Mở file trong `dist/` trực tiếp sẽ không tải được CSS vì đường dẫn `/_astro/` không phân giải với giao thức `file://`.

## 4. Core Logic Summary

Mỗi section trang chủ là một component trong `src/components/home/`, ghép lại ở `src/pages/index.astro`.
Bài viết là file Markdown trong `src/content/blog/`, schema Zod ở `src/content.config.ts` bắt buộc đủ trường SEO — thiếu hoặc sai độ dài thì build dừng ngay.
Thông tin dùng chung và các mục `TODO` nằm trong `src/consts.ts`.

## 5. Key Constraints

**Quy trình làm việc (ưu tiên cao nhất)**
- Tuân thủ tuyệt đối các quyết định trong [DECISIONS.md](docs/DECISIONS.md); không tự đổi công nghệ, thư viện, kiến trúc.
- Không tự sửa code ngoài phạm vi được yêu cầu; muốn thay đổi thêm phải hỏi ý người dùng trước.
- **Mọi giao diện phải dựng mockup cho người dùng duyệt TRƯỚC khi code.** Chưa duyệt thì không viết code giao diện. Sửa nhỏ trong phạm vi đã duyệt thì không cần.
- Mục ghi "chưa chốt": không tự chọn giá trị, phải hỏi người dùng ([OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md)).
- Toàn bộ tài liệu nằm trong `docs/` (ngoài `README.md`, `CLAUDE.md` ở gốc).

**Đầu phiên:** đọc `docs/CURRENT.md` → `docs/OPEN_QUESTIONS.md`; xem `docs/reference/` để biết brief và mockup gốc.

**Trước khi kết thúc hoặc chuyển phiên (bắt buộc):**
- Luôn cập nhật: `docs/CURRENT.md` (trạng thái thực tế, việc tiếp theo, rủi ro), `docs/TASK.md` (trạng thái task), `docs/CHANGELOG.md` (mục theo ngày).
- Cập nhật khi có thay đổi: `docs/DECISIONS.md` (ID `D-xx` tăng dần, kèm phương án đã loại và lý do; đổi quyết định cũ thì thêm mục mới, không xóa), `docs/OPEN_QUESTIONS.md`, `docs/SITEMAP.md`, `CLAUDE.md` (giữ dưới 150 dòng), `README.md`.
- Quy tắc ghi: ngày tuyệt đối `YYYY-MM-DD`; không ghi secret hay dữ liệu khách; ghi sự thật đã kiểm chứng, mục chưa chắc ghi "chưa chốt"; không để liên kết chết; commit tài liệu cùng thay đổi code.

**Code**
- TypeScript strict; cấm `any` và `@ts-ignore` (ngoại lệ phải có comment nêu lý do).
- Cấm `console.log`; chỉ cho phép `console.warn` và `console.error`.
- Mỗi section là một component riêng; không nhồi nhiều section vào một file.
- Dữ liệu lặp lại (danh sách bước, tính năng, câu hỏi) tách thành mảng trong phần frontmatter, không viết tay nhiều lần trong HTML.
- Đặt tên: file component `PascalCase.astro`, file khác `kebab-case`; biến và hàm `camelCase`; tên bằng tiếng Anh, comment bằng tiếng Việt.
- Code gọn, mỗi file một trách nhiệm; không để code chết hay TODO không rõ chủ.

**Nội dung và dữ liệu mẫu**
- **Không bịa số liệu, tên khách hàng, giá hay thông tin pháp nhân.** Ba vùng còn là mẫu (trích dẫn phòng khám, bảng giá, pháp nhân) phải giữ nhãn cam và cờ `isPlaceholder` cho tới khi có dữ liệu thật.
- Không đưa trang lên mạng khi ba vùng đó chưa có dữ liệu thật.
- Không ghi số phiên bản phần mềm ở bất kỳ đâu trên trang (D-60).
- `public/nexamed-full.txt` phải khớp đúng phạm vi thật của phần mềm: không ghi tính năng chưa có (chi trả BHYT, LIS, PACS, công nợ bệnh nhân, chữ ký số).
- Ảnh chụp màn hình không được chứa tên thật, số căn cước, số thẻ bảo hiểm hay chẩn đoán thật.

**Giao diện** (chi tiết [DESIGN_PRINCIPLES.md](docs/DESIGN_PRINCIPLES.md))
- Bảng màu và bán kính theo brief NEXA Med, khai trong `src/styles/tokens.css`. Component chỉ dùng token, không viết thẳng mã màu.
- CSS ba tầng: `tokens.css` → `base.css` → `components.css`, gộp ở `global.css`. Style riêng của một section đặt trong thẻ `<style>` của chính component đó.
- Không được trông như mẫu AI sinh ra: không gradient tím–xanh mặc định, không glassmorphism dùng bừa, không emoji làm icon, không căn giữa tất cả.
- **Responsive bắt buộc**: chạy tốt từ 360px trở lên, không cuộn ngang ở mọi kích thước, vùng bấm tối thiểu 44px.
- Hiệu ứng chỉ CSS đơn giản, tôn trọng `prefers-reduced-motion`. Cấm thư viện animation.

**SEO và hiệu suất** (chi tiết [SEO.md](docs/SEO.md))
- Mọi trang đi qua `BaseLayout`, dùng chung `Seo.astro`; không tự viết thẻ `<head>` rời rạc.
- Liên kết nội bộ bắt đầu bằng `/` phải bọc `withBase()` (`src/lib/url.ts`), nếu không bản xem thử dưới `/webnexa` sẽ vỡ (D-55). Liên kết trong bài Markdown được tự xử lý.
- Mỗi trang đúng một `<h1>`, heading không nhảy cấp, mọi ảnh có `alt` tiếng Việt kèm `width` và `height`.
- Nội dung chính phải nằm sẵn trong HTML, không render bằng JavaScript phía client.
- Trang mới tự vào sitemap; trang không nên lập chỉ mục thì đặt `noindex` và thêm vào bộ lọc trong `astro.config.mjs`.
- Mục tiêu Lighthouse mobile ≥ 90 ở Performance và SEO.

**Quy trình git**
- Commit theo Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`…).
- Chạy `pnpm lint` và `pnpm check` đạt trước khi commit.
- Remote GitHub `origin`. `main` luôn chạy được; làm trên nhánh `feat/...`, `fix/...`, `docs/...` rồi gộp qua pull request.
- Không push trực tiếp lên `main`, không force-push; chỉ push hoặc tạo PR khi người dùng yêu cầu.

## 6. Additional Documentation

- [docs/CURRENT.md](docs/CURRENT.md): đọc đầu mỗi phiên — trạng thái, việc tiếp theo, rủi ro.
- [docs/TASK.md](docs/TASK.md): danh sách công việc theo giai đoạn.
- [docs/DECISIONS.md](docs/DECISIONS.md): vì sao chọn công nghệ và cách làm hiện tại.
- [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md): mục chưa chốt, cần hỏi người dùng.
- [docs/SITEMAP.md](docs/SITEMAP.md): sơ đồ trang và quy tắc khi thêm trang mới.
- [docs/PRICING.md](docs/PRICING.md): cách chia gói NEXA Core và nhóm mở rộng — sửa ở đây trước khi sửa `src/data/pricing.ts`.
- [docs/handoffs/](docs/handoffs/): file chuyển phiên khi còn việc làm dở.
- [docs/DESIGN_PRINCIPLES.md](docs/DESIGN_PRINCIPLES.md): nguyên tắc thiết kế và kiến trúc CSS.
- [docs/SEO.md](docs/SEO.md): quy tắc SEO, đường dẫn và checklist kiểm tra sau mỗi lần build.
- [docs/CHANGELOG.md](docs/CHANGELOG.md): lịch sử thay đổi theo ngày.
- [docs/reference/](docs/reference/): brief và mockup gốc đã duyệt — nguồn tham chiếu chính xác về bố cục và câu chữ.
- Tài liệu của hướng cũ đã xoá khỏi `docs/`; lấy lại từ nhánh `chore/init-nextjs` nếu quay về làm website NEXA Solution.
