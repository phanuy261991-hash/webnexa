# CURRENT: Trạng thái hiện tại

Cập nhật lần cuối: 2026-11-28 (kết thúc phiên 1)

Đọc file này đầu mỗi phiên, sau đó đọc [CLAUDE.md](../CLAUDE.md). Cuối phiên: cập nhật "Trạng thái", "Việc tiếp theo", [TASK.md](TASK.md), và thêm mục vào [CHANGELOG.md](CHANGELOG.md).

## Bối cảnh dự án

Website cho công ty NEXA Solution, sản phẩm đầu tiên NEXA Med; sau này thêm NEXA Edu, NEXA ERM. Chủ dự án không chỉ định sẵn công nghệ, đã chốt qua trắc nghiệm trong phiên 1. Giao tiếp bằng tiếng Việt.

Chủ dự án muốn agent: hỏi trước khi đổi, tuân thủ quyết định đã chốt, ưu tiên dùng chung code, code gọn và bảo mật. Với mục chưa chốt, hỏi dạng trắc nghiệm có giải thích ưu/nhược và đánh dấu phương án đề xuất.

## Trạng thái (kết thúc phiên 1)

- Giai đoạn: lập kế hoạch và tài liệu. **Chưa có mã nguồn**, chưa có `package.json`. Đã `git init` nhánh `main` (chưa có remote, Q-21).
- Thư mục: `c:\Projects\webNexamed`, Windows 11.
- Toàn bộ tài liệu nằm trong `docs/` (quyết định của chủ dự án), ngoài `README.md` và `CLAUDE.md` ở thư mục gốc.
- Cấu trúc tài liệu theo mẫu người dùng cung cấp: README, CLAUDE, docs/{PLAN, TASK, CURRENT, CHANGELOG, DECISIONS, PRD/}. File kỹ thuật (ARCHITECTURE, ADMIN_CMS, DATABASE, I18N, CODING_STANDARDS) và OPEN_QUESTIONS đặt thêm trong `docs/`.
- Đã dựng khung thư mục `src/`, `messages/`, `public/` (chỉ `.gitkeep`) và file cấu hình gốc (`.gitignore`, `.gitattributes`, `.editorconfig`, `.env.example`). Chi tiết ở [ARCHITECTURE.md](ARCHITECTURE.md).
- PRD đã có 6 file (01 đến 06); phần "Chưa chốt" của mỗi PRD trỏ tới mã Q-xx trong [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).

## Quyết định chính (chi tiết ở [DECISIONS.md](DECISIONS.md))

- 1 site nhiều trang: `/[locale]`, `/nexa-med`, sau này `/nexa-edu`, `/nexa-erm`, `/blog`, `/contact`, `/admin`.
- Next.js App Router + TypeScript strict + Tailwind + shadcn/ui, pnpm, ESLint + Prettier.
- Song ngữ vi/en bằng next-intl; render ISR.
- Admin tự viết: Auth.js + Postgres + Drizzle + Tiptap; vai trò admin và editor.
- Form liên hệ lưu Postgres và gửi email; hosting VPS VN + Docker + Nginx.
- Cấu trúc thư mục feature-based.

## Việc tiếp theo (theo thứ tự; chi tiết ở [TASK.md](TASK.md))

1. Chốt Q-03 (tên script migration DB) trong [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md). Mục P1 khác đã chốt: version (D-21), test (D-22), đặt tên (D-23), git (D-24).
2. Khởi tạo Next.js bằng pnpm, tra version stable mới nhất từ npm registry (không đoán), cấu hình TypeScript strict, ESLint, Prettier, Tailwind, shadcn/ui, next-intl, Vitest, Playwright, Husky + commitlint (T-005 đến T-011).
3. Cập nhật CLAUDE.md: thay "(chưa chốt version)" bằng version thật, xác nhận Dev Commands chạy được.
4. Làm theo [PLAN.md](PLAN.md): site công khai → form liên hệ → đăng nhập → blog → lead/người dùng → nội dung sản phẩm → triển khai.
5. Trước mỗi module: đọc PRD tương ứng, hỏi người dùng các mục "Chưa chốt" liên quan.

## Rủi ro và lưu ý

- Phạm vi admin lớn (auth, phân quyền, upload, editor, i18n, sửa nội dung sản phẩm đều tự viết). Làm tuần tự, không song song, dùng thư viện chuẩn thay vì tự viết lại.
- Tự vận hành VPS: phải tự lo SSL, backup Postgres, cập nhật bảo mật (Q-17 đến Q-19). Chưa có kế hoạch cụ thể.
- Bảng `leads` chứa dữ liệu cá nhân: chỉ admin đọc, không log nội dung.
- Mỗi Server Action ghi dữ liệu phải: kiểm quyền → validate Zod → ghi → revalidate ISR. Thiếu bước nào cũng là lỗi.
- "(chưa chốt version)" trong CLAUDE.md là chủ ý, không tự điền từ trí nhớ; kiểm tra version thật khi khởi tạo.
- Các PRD ghi lại những gì đã chốt; trường form, section sản phẩm, nội dung trang chưa có số liệu thật nên để "Chưa chốt", không tự bịa.

## Cách tiếp tục phiên mới

1. Đọc CURRENT.md → CLAUDE.md → [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).
2. Đọc PRD và file kỹ thuật theo việc sắp làm (xem "Additional Documentation" trong CLAUDE.md).
3. Nếu yêu cầu mới trái với [DECISIONS.md](DECISIONS.md), nêu rõ mâu thuẫn và hỏi trước khi làm.
