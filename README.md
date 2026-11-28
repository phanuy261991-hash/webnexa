# NEXA Solution Website

Website giới thiệu công ty NEXA Solution và các sản phẩm phần mềm: NEXA Med (sản phẩm đầu tiên), sau này NEXA Edu, NEXA ERM.

**Trạng thái:** đã khởi tạo nền Next.js (i18n, SEO cơ bản, công cụ lint/test); chưa có nội dung trang. Xem [docs/CURRENT.md](docs/CURRENT.md).

## Tính năng dự kiến

- Trang giới thiệu công ty và một trang cho mỗi sản phẩm
- Song ngữ Việt/Anh
- Blog
- Form liên hệ / đăng ký demo
- Trang quản trị: đăng bài, sửa nội dung trang sản phẩm, xem danh sách khách đăng ký, phân quyền admin/editor

## Công nghệ

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, next-intl, Auth.js, PostgreSQL, Drizzle ORM, Tiptap. Quản lý gói bằng pnpm. Triển khai trên VPS (Docker + Nginx).

Version cụ thể ghi trong [CLAUDE.md](CLAUDE.md).

## Chạy dự án (sau khi khởi tạo)

```bash
pnpm install
pnpm dev
```

Cần file `.env` (copy từ `.env.example`) và Postgres chạy bằng Docker. Các lệnh khác xem [CLAUDE.md](CLAUDE.md).

## Cấu trúc tài liệu

```
README.md              Giới thiệu dự án (cho người)
CLAUDE.md              Quy tắc làm việc và index kỹ thuật cho Claude
docs/
  PLAN.md              Lộ trình phát triển theo giai đoạn
  TASK.md              Danh sách công việc và trạng thái
  CURRENT.md           Trạng thái hiện tại, việc tiếp theo (đọc đầu mỗi phiên)
  CHANGELOG.md         Lịch sử thay đổi
  DECISIONS.md         Các quyết định đã chốt và lý do
  OPEN_QUESTIONS.md    Các mục chưa chốt
  PRD/                 Yêu cầu sản phẩm theo từng module (01 đến 06)
  ARCHITECTURE.md      Kiến trúc, cấu trúc route và thư mục, ISR
  ADMIN_CMS.md         Trang quản trị, vai trò, bảo mật
  DATABASE.md          Postgres + Drizzle
  I18N.md              Quy tắc song ngữ vi/en
  CODING_STANDARDS.md  Quy chuẩn viết code
```

Toàn bộ tài liệu nằm trong `docs/`.

## Cấu trúc mã nguồn

```
src/
  app/                  Route, layout, page (mỏng)
  features/             Theo tính năng: blog, leads, products, auth
  components/           ui (shadcn/ui), layout (header, footer)
  lib/  i18n/  db/      Tiện ích dùng chung, cấu hình next-intl, schema + migration
messages/               vi.json, en.json
public/                 Tài nguyên tĩnh
```

Chi tiết ở [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Quy trình tài liệu

- Đầu phiên: đọc `docs/CURRENT.md`.
- Trước khi làm một module: đọc PRD tương ứng trong `docs/PRD/`.
- Sau khi làm: cập nhật `docs/TASK.md`, `docs/CURRENT.md`, `docs/CHANGELOG.md`; có quyết định mới thì ghi `docs/DECISIONS.md`.
