# CLAUDE.md

## 1. Project Overview

Website NEXA Solution gồm: trang giới thiệu công ty, một trang cho mỗi sản phẩm (hiện có NEXA Med; sau này NEXA Edu, NEXA ERM), blog và form liên hệ/đăng ký demo.
Khách truy cập xem nội dung song ngữ Việt/Anh và gửi form (gửi email qua Resend/SMTP, đồng thời lưu vào Postgres).
Nhân sự nội bộ đăng nhập trang quản trị để đăng bài blog, sửa nội dung trang sản phẩm và xem danh sách khách đăng ký, theo vai trò (admin, biên tập viên).

## 2. Tech Stack

- Node.js 26 (LTS), package manager **pnpm 9.15.9** (cấm npm/yarn, chỉ commit `pnpm-lock.yaml`)
- Next.js 16.4.6 (App Router, Turbopack) + React 19.3.1 + TypeScript ~6.0.3 strict (không nâng TS lên 7 vì typescript-eslint chỉ hỗ trợ `<6.1`)
- Next 16 khác kiến thức cũ (`src/proxy.ts` thay middleware, `params` bất đồng bộ): đọc `node_modules/next/dist/docs/` trước khi viết code Next.js
- Tailwind CSS 4.3.5 + shadcn/ui (chỉ có `components.json` và `cn`; component thêm vào phải viết lại theo token)
- next-intl 4.16.2: `vi` / `en`, mặc định `vi`
- PostgreSQL 18 (Docker, dev) + Drizzle ORM 0.45.4 + drizzle-kit 0.31.11 + pg 8.23.1; Zod 4.6.7
- Render trang công khai: ISR, gọi revalidate khi admin ghi dữ liệu
- ESLint 10.16.0 + Prettier 3.10.1; Vitest 5.1.2 (unit) + Playwright 1.65.1 (e2e); Husky + lint-staged + commitlint
- Chưa cài (cài khi làm feature): Auth.js (Q-05: v4 stable hay v5 beta), Tiptap, Resend/SMTP (Q-12)
- Triển khai: VPS Docker + Nginx (chưa chốt nhà cung cấp, Q-17)

## 3. Dev Commands

Script có sẵn trong `package.json`:

```bash
pnpm install          # cài dependencies
pnpm dev              # chạy dev server
pnpm build            # build production
pnpm lint             # ESLint
pnpm typecheck        # tsc --noEmit
```

Cần `.env` (copy từ `.env.example`) và Postgres chạy qua Docker trước khi dùng DB; `pnpm build` production cần `NEXT_PUBLIC_SITE_URL`. Test: `pnpm test` (Vitest), `pnpm test:e2e` (Playwright, lần đầu chạy `pnpm exec playwright install chromium`). Script DB: `pnpm db:generate`, `pnpm db:migrate`, `pnpm db:studio` (xem [DATABASE.md](docs/DATABASE.md)).

## 4. Core Logic Summary

Mỗi miền nghiệp vụ nằm trong `src/features/<blog|leads|products|auth|...>/`; thêm sản phẩm mới chỉ thêm route và content, không sửa code feature cũ.
Mọi thao tác ghi dữ liệu đi qua Server Action/Route Handler, bắt buộc validate Zod và kiểm tra vai trò ở server.
Chi tiết đầy đủ và edge case xem [ARCHITECTURE.md](docs/ARCHITECTURE.md) và [ADMIN_CMS.md](docs/ADMIN_CMS.md).

## 5. Key Constraints

**Quy trình làm việc (ưu tiên cao nhất)**
- Tuân thủ tuyệt đối các quyết định đã chốt trong file này; không tự đổi công nghệ, thư viện, kiến trúc.
- Không tự sửa code ngoài phạm vi được yêu cầu; muốn thay đổi thêm phải hỏi ý người dùng trước.
- **Mọi giao diện phải dựng mockup cho người dùng duyệt TRƯỚC khi code.** Áp dụng cho trang mới, section mới, màn hình admin, thay đổi bố cục đáng kể. Chưa duyệt thì không viết code giao diện. Sửa nhỏ (đổi chữ, sửa lỗi, tinh chỉnh khoảng cách đã duyệt) thì không cần.
- Mục ghi "chưa chốt": không tự chọn giá trị, phải hỏi người dùng (danh sách: [OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md)).
- Toàn bộ tài liệu nằm trong `docs/` (ngoài `README.md`, `CLAUDE.md` ở gốc).

**Đầu phiên:** đọc `docs/CURRENT.md` → `docs/OPEN_QUESTIONS.md`; trước khi làm một module, đọc PRD tương ứng trong `docs/PRD/`.

**Trước khi kết thúc hoặc chuyển phiên (bắt buộc):** cập nhật các file sau để phiên sau có đủ ngữ cảnh.
- Luôn cập nhật:
  - `docs/CURRENT.md`: ngày cập nhật, trạng thái thực tế (đã có/chưa có gì), việc tiếp theo theo thứ tự, rủi ro, điều đang dang dở.
  - `docs/TASK.md`: đổi trạng thái `[ ]`/`[~]`/`[x]`/`[!]` của task; task bị chặn ghi lý do.
  - `docs/CHANGELOG.md`: thêm mục theo ngày với Added/Changed/Fixed/Removed, ghi file bị ảnh hưởng.
- Cập nhật khi có thay đổi tương ứng:
  - `docs/DECISIONS.md`: quyết định mới (ID `D-xx` tăng dần, kèm phương án đã loại và lý do); đổi quyết định cũ thì thêm mục mới, không xóa mục cũ.
  - `docs/OPEN_QUESTIONS.md`: thêm mục chưa chốt (`Q-xx`); mục đã chốt thì xóa khỏi đây và ghi vào DECISIONS.
  - `docs/PRD/*`: yêu cầu, phạm vi hoặc tiêu chí hoàn thành đổi.
  - `docs/PLAN.md`: thứ tự hoặc phạm vi giai đoạn đổi.
  - `docs/ARCHITECTURE.md`, `ADMIN_CMS.md`, `DATABASE.md`, `I18N.md`, `CODING_STANDARDS.md`: cấu trúc, quy tắc hoặc schema kỹ thuật đổi.
  - `CLAUDE.md`: tech stack, version, lệnh, ràng buộc đổi; luôn giữ dưới 150 dòng, chi tiết đẩy sang `docs/`.
  - `README.md`: cách chạy dự án hoặc cấu trúc thư mục đổi.
- Quy tắc ghi: dùng ngày tuyệt đối `YYYY-MM-DD` (không ghi "hôm qua", "tuần trước"); không ghi secret hay dữ liệu khách; ghi sự thật đã kiểm chứng, mục chưa chắc ghi "chưa chốt"; kiểm tra không còn liên kết chết; commit tài liệu cùng thay đổi code liên quan.

**Code**
- TypeScript strict; cấm `any` và `@ts-ignore` (ngoại lệ phải có comment nêu lý do).
- Mọi input phía server (form, API, Server Action) phải parse bằng Zod trước khi xử lý.
- Cấm hardcode chữ hiển thị; mọi chuỗi giao diện nằm trong `messages/vi.json` và `messages/en.json`, hai file luôn đủ key như nhau.
- Server Component là mặc định; chỉ thêm `"use client"` khi thật sự cần state, effect hoặc event.
- Ưu tiên dùng chung code: trước khi viết mới phải tìm component/hàm/schema đã có để tái sử dụng; không copy-paste giữa các feature.
- Code gọn, đặt tên rõ nghĩa, mỗi file một trách nhiệm; không để code chết, console.log, TODO không rõ chủ.
- Đặt tên: file `kebab-case`, component `PascalCase`, biến/hàm `camelCase`, bảng DB `snake_case`; tên bằng tiếng Anh, comment bằng tiếng Việt (chi tiết [CODING_STANDARDS.md](docs/CODING_STANDARDS.md)).
- Logic kiểm quyền và schema Zod mới phải có test Vitest.

**Bảo mật**
- Mọi route và Server Action của admin phải kiểm tra phiên đăng nhập và vai trò ở server, không chỉ ẩn nút ở giao diện.
- Secret không bao giờ nằm trong source/git (giấu file trong source không phải bảo mật). Chỉ đọc secret qua `src/lib/env.server.ts` (server-only + Zod); `src/lib/env.ts` chỉ chứa biến `NEXT_PUBLIC_*` công khai; không log, không trả secret ra response; `.env.example` chỉ chứa tên biến.
- Production: file env đặt ngoài thư mục source, chỉ tài khoản chạy app đọc được, truyền vào container lúc chạy, không đưa secret vào image (chi tiết [SECURITY.md](docs/SECURITY.md)).
- Truy vấn DB chỉ qua Drizzle (tham số hóa); cấm nối chuỗi SQL.
- Nội dung do Tiptap tạo ra phải được sanitize trước khi render ra HTML.
- Form công khai phải có chống spam (honeypot hoặc Turnstile) và giới hạn tần suất.

**Giao diện** (chi tiết [DESIGN_PRINCIPLES.md](docs/DESIGN_PRINCIPLES.md))
- Mục tiêu: đẹp, ấn tượng, **có chiều sâu**. Được dùng gradient (trong tông thương hiệu), bóng nhiều tầng, quầng sáng, lớp nhiễu, nghiêng 3D.
- Ràng buộc duy nhất: **không được trông như mẫu AI sinh ra** — không gradient tím–xanh mặc định, không glassmorphism dùng bừa, không lưới ba thẻ bo tròn giống hệt nhau, không emoji làm icon, không căn giữa tất cả.
- Xen kẽ nền sáng và nền tối giữa các section; không bọc mọi khối trong khung bo tròn rời rạc.
- CSS gọn và phân cấp trong `src/styles/` (tokens → base → components). Cấm `style={{}}` và giá trị tùy ý (`bg-[#...]`); ESLint chặn.
- Màu, cỡ, bán kính, bóng, gradient chỉ lấy từ token; chuỗi class lặp từ 2 nơi trở lên gom thành component (cva).
- Thêm component shadcn phải viết lại theo token và bảng màu thương hiệu.
- **Responsive là bắt buộc**: chạy tốt từ 360px đến màn hình rộng, đặc biệt điện thoại và iPad (dọc 768px, ngang 1024px). Không cuộn ngang ở mọi kích thước; vùng bấm tối thiểu 44px; menu ngang ẩn thì phải có nút menu thay thế. Breakpoint chuẩn trong [DESIGN_PRINCIPLES.md](docs/DESIGN_PRINCIPLES.md).

**SEO** (chi tiết [SEO.md](docs/SEO.md))
- Mọi trang công khai gọi `buildMetadata()` (title, description, canonical, hreflang vi/en/x-default, Open Graph); không tự viết metadata rời rạc.
- Mỗi trang đúng 1 `<h1>`, heading không nhảy cấp, mọi ảnh có `alt`, URL ngắn không dấu; nội dung chính phải có trong HTML render từ server.
- Trang mới phải thêm vào `src/app/sitemap.ts`. Bài blog chỉ xuất bản khi qua bộ kiểm tra SEO bắt buộc.

**Hiệu suất** (chi tiết [PERFORMANCE.md](docs/PERFORMANCE.md))
- Core Web Vitals: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. Ảnh qua `next/image`, font qua `next/font`.
- Hiệu ứng chỉ CSS đơn giản (transform/màu, ≤ 300ms, tôn trọng `prefers-reduced-motion`); cấm thư viện animation, parallax, video nền khi chưa được duyệt.
- Code admin và Tiptap không được lọt vào bundle trang công khai.

**Quy trình git**
- Commit theo Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`...).
- Chạy `pnpm lint` và `pnpm typecheck` đạt trước khi commit.
- Remote: GitHub (chưa cấu hình, chờ URL). `main` luôn chạy được và là nhánh deploy; làm trên nhánh `feat/...`, `fix/...`, `docs/...`, `chore/...` rồi gộp qua pull request.
- Không push trực tiếp lên `main`, không force-push; chỉ push hoặc tạo PR khi người dùng yêu cầu.

## 6. Additional Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): dùng khi thêm route, trang sản phẩm mới hoặc feature mới; có cấu trúc thư mục và luồng dữ liệu.
- [docs/ADMIN_CMS.md](docs/ADMIN_CMS.md): dùng khi làm trang quản trị, phân quyền, đăng bài, quản lý lead.
- [docs/DATABASE.md](docs/DATABASE.md): dùng khi đổi schema, tạo migration hoặc truy vấn dữ liệu.
- [docs/I18N.md](docs/I18N.md): dùng khi thêm ngôn ngữ, thêm chuỗi giao diện hoặc nội dung song ngữ.
- [docs/CODING_STANDARDS.md](docs/CODING_STANDARDS.md): dùng khi viết hoặc review code; có quy ước đặt tên, mẫu Server Action.
- [docs/DESIGN_PRINCIPLES.md](docs/DESIGN_PRINCIPLES.md): dùng khi thiết kế giao diện, viết CSS hoặc thêm component; có điều cấm, kiến trúc CSS.
- [docs/LANDING_PAGE_BLUEPRINT.md](docs/LANDING_PAGE_BLUEPRINT.md): dùng khi dựng trang chủ, trang sản phẩm, trang liên hệ; có thứ tự section và ràng buộc.
- [docs/SEO.md](docs/SEO.md): dùng khi tạo trang, viết nội dung hoặc làm bộ kiểm tra SEO cho blog; có checklist.
- [docs/PERFORMANCE.md](docs/PERFORMANCE.md): dùng khi thêm trang, ảnh, hiệu ứng hoặc thư viện; có ngân sách và danh sách hiệu ứng.
- [docs/SECURITY.md](docs/SECURITY.md): dùng khi thêm biến môi trường, tích hợp dịch vụ hoặc triển khai; có quy tắc bảo vệ secret.
- [docs/PRD/](docs/PRD/): dùng trước khi làm một module để biết yêu cầu, phạm vi, tiêu chí hoàn thành (01 Public-Site đến 06 Admin-Leads-Users).
- [docs/PLAN.md](docs/PLAN.md) và [docs/TASK.md](docs/TASK.md): dùng để biết lộ trình và việc đang làm.
- [docs/CURRENT.md](docs/CURRENT.md): dùng đầu mỗi phiên để biết trạng thái hiện tại và việc tiếp theo.
- [docs/DECISIONS.md](docs/DECISIONS.md): dùng để biết vì sao một công nghệ/cách làm được chọn trước khi đề xuất thay đổi.
- [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md): dùng để biết mục nào chưa chốt và cần hỏi người dùng.
- [docs/CHANGELOG.md](docs/CHANGELOG.md): dùng để xem lịch sử thay đổi theo ngày.
