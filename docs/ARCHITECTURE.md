# Architecture

## Cấu trúc website (đã chốt)

Một codebase, một domain, nhiều route. Trang công ty là trang chủ; mỗi sản phẩm là một nhóm route riêng.

```
/[locale]                  # NEXA Solution (trang chủ)
/[locale]/nexa-med         # NEXA Med
/[locale]/nexa-edu         # (sau này)
/[locale]/nexa-erm         # (sau này)
/[locale]/blog, /[locale]/blog/[slug]
/[locale]/contact          # form liên hệ / đăng ký demo
/admin/...                 # trang quản trị (đăng nhập bắt buộc)
```

`[locale]` là `vi` hoặc `en`. Route `/admin` có thể không cần tiền tố locale (chưa chốt, hỏi người dùng trước khi làm).

## Cấu trúc thư mục (feature-based, đã chốt)

```
src/
  app/                  # chỉ chứa route, layout, page; mỏng, gọi vào features
  features/
    blog/               # components, actions, queries, schemas của blog
    leads/              # form liên hệ/demo và danh sách khách
    products/           # nội dung trang sản phẩm
    auth/               # đăng nhập, phân quyền
  components/ui/        # shadcn/ui và thành phần dùng chung
  components/layout/    # header, footer, khung trang dùng chung
  lib/                  # tiện ích dùng chung (db client, mailer, auth config)
  i18n/                 # cấu hình next-intl (routing, request)
  db/schema/            # schema Drizzle, mỗi bảng một file
  db/migrations/        # migration do drizzle-kit sinh ra
messages/               # vi.json, en.json
public/                 # tài nguyên tĩnh (logo, favicon, ảnh)
```

Mỗi `features/<tên>/` gồm 4 thư mục con: `components/`, `actions/` (Server Action), `queries/` (truy vấn DB), `schemas/` (Zod).

Khung thư mục đã được tạo sẵn (chứa `.gitkeep`) trước khi có mã nguồn. Cấu trúc route trong `src/app/` mới có các thư mục `[locale]/{nexa-med,blog,contact}`, `admin`, `api/auth`; thư mục mới chỉ thêm khi làm tính năng tương ứng.

Đã có thêm (ngoài khung ban đầu): `src/styles/` (CSS ba tầng: `tokens.css`, `base.css`, `components.css`), `src/components/seo/` (JSON-LD), `src/lib/{env,env.server,seo,utils}.ts`, `src/proxy.ts` (next-intl; Next 16 dùng `proxy.ts` thay `middleware.ts`), `src/app/{robots,sitemap}.ts`, `tests/unit`, `tests/e2e`.

File cấu hình gốc: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.prettierrc.json`, `vitest.config.mts`, `playwright.config.ts`, `drizzle.config.ts`, `commitlint.config.mjs`, `.lintstagedrc.mjs`, `components.json`, `docker-compose.yml` (Postgres dev), `.dockerignore`, `.nvmrc`, cùng `.gitignore`, `.gitattributes`, `.editorconfig`, `.env.example`. `AGENTS.md` ở gốc do `next dev` tự sinh (nhắc đọc tài liệu Next 16), giữ nguyên, không sửa tay.

Quy tắc: feature không import trực tiếp từ feature khác; phần dùng chung đặt trong `components/ui` hoặc `lib`.

## Thêm sản phẩm mới (NEXA Edu, NEXA ERM)

1. Thêm route `src/app/[locale]/nexa-<ten>/`.
2. Thêm nội dung trong `src/features/products/` và key dịch tương ứng.
3. Dùng lại header, footer, section component sẵn có; không sửa code của sản phẩm khác.

## Chiến lược render (đã chốt: ISR)

- Trang công khai (trang chủ, sản phẩm, blog) được sinh sẵn và cập nhật bằng ISR.
- Mọi Server Action ghi dữ liệu của admin phải gọi `revalidatePath`/`revalidateTag` cho đúng trang bị ảnh hưởng (cả `vi` và `en`).
- Trang admin và API luôn render động, không cache.
- Chạy bằng `next start` trên VPS; không dùng static export vì cần ISR.

## Luồng dữ liệu

- Trang công khai: Server Component đọc Postgres (qua Drizzle) hoặc messages, render HTML.
- Ghi dữ liệu: Client form gọi Server Action, validate Zod, kiểm tra quyền, ghi DB.
- Form liên hệ: validate Zod, chống spam, lưu bảng leads, gửi email; lỗi gửi email không được làm mất bản ghi lead.

## Chưa chốt

- Thời gian revalidate dự phòng (giây) cho ISR.
- Nhà cung cấp VPS, cấu hình Docker/Nginx, quy trình CI/CD, chiến lược backup Postgres.
- Nơi lưu ảnh upload (ổ đĩa VPS hay object storage).
