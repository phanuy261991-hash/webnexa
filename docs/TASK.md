# TASK: Danh sách công việc

Trạng thái: `[ ]` chưa làm, `[~]` đang làm, `[x]` xong, `[!]` bị chặn (ghi lý do). Gắn theo giai đoạn trong [PLAN.md](PLAN.md). Cập nhật cuối mỗi phiên.

## Giai đoạn 0: Chuẩn bị
- [x] T-001 Chốt hướng kiến trúc, công nghệ, quy tắc code (xem DECISIONS)
- [x] T-002 Tạo CLAUDE.md và tài liệu dự án
- [x] T-003 Chốt mục P1: chính sách version (D-21), test (D-22), đặt tên (D-23), script DB (D-26); version thật điền khi khởi tạo (T-009)
- [x] T-004 `git init` nhánh `main`, có `.gitignore` (D-24); remote chưa có (Q-21)
- [x] T-005 Khởi tạo Next.js 16.4.6 bằng pnpm, TypeScript strict (version thật: D-28)
- [x] T-006 Cấu hình ESLint, Prettier, Tailwind 4 + CSS 3 tầng trong `src/styles/`; shadcn chỉ giữ `components.json` + `cn` (D-37)
- [x] T-007 Cấu hình next-intl (vi/en), `src/proxy.ts`, `messages/vi.json`, `en.json`
- [x] T-008 `.env.example`, `docker-compose.yml` (Postgres 18), `drizzle.config.ts`
- [x] T-009 Điền version thật vào CLAUDE.md; đã chạy được: install, dev (qua e2e), build, lint, typecheck, test, test:e2e
- [x] T-010 Dựng khung thư mục (`src/...`, `messages/`, `public/`) và file cấu hình gốc (`.gitignore`, `.gitattributes`, `.editorconfig`, `.env.example`); chưa cài thư viện
- [x] T-011 Cấu hình Vitest + Playwright (`tests/unit`, `tests/e2e`), Husky + lint-staged + commitlint
- [x] T-014 Nền SEO: `lib/seo.ts`, `sitemap.ts`, `robots.ts`, JSON-LD, test unit + e2e
- [x] T-015 Bảo mật env: `lib/env.ts` (công khai) và `lib/env.server.ts` (server-only + Zod), `.dockerignore`, mở rộng `.gitignore`
- [x] T-016 Viết tài liệu DESIGN_PRINCIPLES, SEO, PERFORMANCE, SECURITY, LANDING_PAGE_BLUEPRINT
- [x] T-012 Cấu hình remote GitHub và push `main` + `chore/init-nextjs` (D-39)
- [ ] T-017 Người dùng bật bảo vệ nhánh `main` trên GitHub (Q-21b) và gộp PR `chore/init-nextjs` vào `main`
- [ ] T-013 Thêm script `db:generate`, `db:migrate`, `db:studio` khi cấu hình Drizzle (D-26), cùng T-008

## Giai đoạn 1: Trang chung (PRD 01, 03; SITEMAP; LANDING_PAGE_BLUEPRINT)
Phạm vi đợt này: layout + trang chủ + trang liên hệ. NEXA Med chuyển sang giai đoạn 1b (D-40).
- [~] T-101 Người dùng duyệt [SITEMAP.md](SITEMAP.md); chốt Q-30 (đường dẫn tiếng Anh), Q-31 (đối tượng NEXA Med)
- [!] T-102 Nhận logo, mã màu, thông tin liên hệ thật từ người dùng — **đang chờ người dùng gửi**
- [~] T-103 **Mockup cho người dùng duyệt (D-41)** — bản v3 tại https://claude.ai/artifact/2jsNas1RzZdkX2pTksGRAF ; đang chờ duyệt. v1 bị chê nhạt và lỗi thời, v3 đã đổi hướng theo D-47
- [ ] T-104 Token thật trong `tokens.css` (màu, font, bán kính) thay giá trị TẠM
- [ ] T-105 Code layout: header dính có menu xổ xuống, footer 4 cột, chuyển ngôn ngữ
- [ ] T-106 Code bộ section dùng chung: Hero, FeatureGrid, AlternatingFeature, StatsBand, LogoStrip, Faq, CtaBand
- [ ] T-107 Code trang chủ
- [ ] T-108 Code trang liên hệ (giao diện form; xử lý gửi ở giai đoạn 2) và trang cảm ơn `noindex`
- [ ] T-109 Metadata SEO, JSON-LD, cập nhật `sitemap.ts` cho từng trang mới
- [ ] T-110 Lighthouse CI và kiểm tra ngân sách hiệu suất

## Giai đoạn 2: Form liên hệ (PRD 03)
- [ ] T-201 Chốt Q-11 (chống spam), Q-12 (dịch vụ email)
- [ ] T-202 Schema DB `leads` + migration
- [ ] T-203 Form + Server Action (Zod, chống spam, lưu DB, gửi email)

## Giai đoạn 3: Đăng nhập (PRD 04)
- [ ] T-301 Chốt Q-05, Q-06, Q-13
- [ ] T-302 Schema `users`, Auth.js, băm mật khẩu
- [ ] T-303 Hàm `requireRole`, bảo vệ route admin
- [ ] T-304 Giới hạn đăng nhập sai

## Giai đoạn 4: Blog (PRD 02, 05)
- [ ] T-401 Chốt Q-07, Q-08, Q-09
- [ ] T-402 Schema `posts`, danh mục
- [ ] T-403 Admin: danh sách, tạo, sửa, xuất bản bài (Tiptap, VI/EN)
- [ ] T-404 Upload ảnh
- [ ] T-405 Trang blog công khai + ISR + revalidate khi lưu

## Giai đoạn 5: Admin lead + người dùng (PRD 06)
- [ ] T-501 Danh sách lead (chỉ admin)
- [ ] T-502 Quản lý tài khoản admin/editor

## Giai đoạn 6: Nội dung sản phẩm (PRD 05)
- [ ] T-601 Chốt Q-10 (danh sách section, trường)
- [ ] T-602 Schema `product_pages`, form sửa theo section, revalidate

## Giai đoạn 7: Triển khai
- [ ] T-701 Chốt Q-17, Q-18, Q-19
- [ ] T-702 Dockerfile, Nginx, SSL
- [ ] T-703 Backup Postgres, CI/CD
