# CLAUDE.md

## 1. Project Overview

Website NEXA Solution gồm: trang giới thiệu công ty, một trang cho mỗi sản phẩm (hiện có NEXA Med; sau này NEXA Edu, NEXA ERM), blog và form liên hệ/đăng ký demo.
Khách truy cập xem nội dung song ngữ Việt/Anh và gửi form (gửi email qua Resend/SMTP, đồng thời lưu vào Postgres).
Nhân sự nội bộ đăng nhập trang quản trị để đăng bài blog, sửa nội dung trang sản phẩm và xem danh sách khách đăng ký, theo vai trò (admin, biên tập viên).

## 2. Tech Stack

- Next.js (App Router) + TypeScript strict (chưa chốt version)
- Tailwind CSS + shadcn/ui (chưa chốt version)
- next-intl: i18n `vi` / `en`, mặc định `vi` (chưa chốt version)
- Auth.js (đăng nhập admin, chưa chốt version)
- PostgreSQL + Drizzle ORM (chưa chốt version)
- Tiptap (editor bài viết), Zod (validate), Resend/SMTP (gửi email form)
- Render trang công khai: ISR, gọi revalidate khi admin ghi dữ liệu
- Lint/format: ESLint + Prettier
- Test: Vitest (unit) + Playwright (e2e)
- Version: dùng bản stable mới nhất lúc khởi tạo (tra npm registry, không đoán); ghi version thật vào đây sau khi khởi tạo
- Package manager: **pnpm** (cấm dùng npm/yarn, chỉ commit `pnpm-lock.yaml`)
- Triển khai: VPS tại Việt Nam, Docker + Nginx (chưa chốt nhà cung cấp VPS)

## 3. Dev Commands

Các script dưới đây là quy ước, cần tạo trong `package.json` khi khởi tạo dự án:

```bash
pnpm install          # cài dependencies
pnpm dev              # chạy dev server
pnpm build            # build production
pnpm lint             # ESLint
pnpm typecheck        # tsc --noEmit
```

Cần `.env` (copy từ `.env.example`) và Postgres chạy qua Docker trước khi `pnpm dev`. Script DB: `pnpm db:generate`, `pnpm db:migrate`, `pnpm db:studio` (xem [DATABASE.md](docs/DATABASE.md)).

## 4. Core Logic Summary

Mỗi miền nghiệp vụ nằm trong `src/features/<blog|leads|products|auth|...>/`; thêm sản phẩm mới chỉ thêm route và content, không sửa code feature cũ.
Mọi thao tác ghi dữ liệu đi qua Server Action/Route Handler, bắt buộc validate Zod và kiểm tra vai trò ở server.
Chi tiết đầy đủ và edge case xem [ARCHITECTURE.md](docs/ARCHITECTURE.md) và [ADMIN_CMS.md](docs/ADMIN_CMS.md).

## 5. Key Constraints

**Quy trình làm việc (ưu tiên cao nhất)**
- Tuân thủ tuyệt đối các quyết định đã chốt trong file này; không tự đổi công nghệ, thư viện, kiến trúc.
- Không tự sửa code ngoài phạm vi được yêu cầu; muốn thay đổi thêm phải hỏi ý người dùng trước.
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
- Secret chỉ nằm trong `.env`, không commit, không dùng tiền tố `NEXT_PUBLIC_` cho secret; luôn có `.env.example` không chứa giá trị thật.
- Truy vấn DB chỉ qua Drizzle (tham số hóa); cấm nối chuỗi SQL.
- Nội dung do Tiptap tạo ra phải được sanitize trước khi render ra HTML.
- Form công khai phải có chống spam (honeypot hoặc Turnstile) và giới hạn tần suất.

**Giao diện**
- Chỉ dùng Tailwind + shadcn/ui; cấm CSS inline và file CSS riêng lẻ; màu, font, khoảng cách lấy từ design token, không hardcode mã màu.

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
- [docs/PRD/](docs/PRD/): dùng trước khi làm một module để biết yêu cầu, phạm vi, tiêu chí hoàn thành (01 Public-Site đến 06 Admin-Leads-Users).
- [docs/PLAN.md](docs/PLAN.md) và [docs/TASK.md](docs/TASK.md): dùng để biết lộ trình và việc đang làm.
- [docs/CURRENT.md](docs/CURRENT.md): dùng đầu mỗi phiên để biết trạng thái hiện tại và việc tiếp theo.
- [docs/DECISIONS.md](docs/DECISIONS.md): dùng để biết vì sao một công nghệ/cách làm được chọn trước khi đề xuất thay đổi.
- [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md): dùng để biết mục nào chưa chốt và cần hỏi người dùng.
- [docs/CHANGELOG.md](docs/CHANGELOG.md): dùng để xem lịch sử thay đổi theo ngày.
