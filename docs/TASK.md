# TASK: Danh sách công việc

Trạng thái: `[ ]` chưa làm, `[~]` đang làm, `[x]` xong, `[!]` bị chặn (ghi lý do). Gắn theo giai đoạn trong [PLAN.md](PLAN.md). Cập nhật cuối mỗi phiên.

## Giai đoạn 0: Chuẩn bị
- [x] T-001 Chốt hướng kiến trúc, công nghệ, quy tắc code (xem DECISIONS)
- [x] T-002 Tạo CLAUDE.md và tài liệu dự án
- [x] T-003 Chốt mục P1: chính sách version (D-21), test (D-22), đặt tên (D-23), script DB (D-26); version thật điền khi khởi tạo (T-009)
- [x] T-004 `git init` nhánh `main`, có `.gitignore` (D-24); remote chưa có (Q-21)
- [ ] T-005 Khởi tạo Next.js bằng pnpm, TypeScript strict
- [ ] T-006 Cấu hình ESLint, Prettier, Tailwind, shadcn/ui
- [ ] T-007 Cấu hình next-intl (vi/en), file `messages/vi.json`, `en.json`
- [ ] T-008 Tạo `.env.example`, docker-compose Postgres, Drizzle config
- [ ] T-009 Điền version thật vào CLAUDE.md, kiểm tra 5 lệnh Dev Commands chạy được
- [x] T-010 Dựng khung thư mục (`src/...`, `messages/`, `public/`) và file cấu hình gốc (`.gitignore`, `.gitattributes`, `.editorconfig`, `.env.example`); chưa cài thư viện
- [ ] T-011 Cấu hình Vitest + Playwright, thêm script `pnpm test`, `pnpm test:e2e`; cấu hình Husky + lint-staged + commitlint (Conventional Commits)
- [ ] T-012 Cấu hình remote GitHub khi người dùng cung cấp URL (Q-21); đề xuất bật bảo vệ nhánh `main` (D-27)
- [ ] T-013 Thêm script `db:generate`, `db:migrate`, `db:studio` khi cấu hình Drizzle (D-26), cùng T-008

## Giai đoạn 1: Site công khai (PRD 01)
- [ ] T-101 Chốt Q-15 (thương hiệu), Q-16 (nội dung)
- [ ] T-102 Layout chung: header, footer, chuyển ngôn ngữ
- [ ] T-103 Trang chủ NEXA Solution
- [ ] T-104 Trang NEXA Med
- [ ] T-105 Metadata SEO và hreflang cho từng trang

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
