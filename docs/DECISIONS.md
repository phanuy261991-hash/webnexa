# Decision Log

Nhật ký các quyết định đã chốt. Quyết định ở đây là cam kết: không đổi nếu chưa hỏi người dùng. Khi đổi, thêm mục mới và đánh dấu mục cũ là `Thay thế bởi D-xx`, không xóa.

Định dạng: ID | Ngày | Quyết định | Phương án đã loại | Lý do

| ID | Ngày | Quyết định | Đã loại | Lý do |
|---|---|---|---|---|
| D-01 | 2026-11-28 | 1 site nhiều trang trên một domain (`/nexa-med`, `/nexa-edu`...) | 2 site riêng; monorepo nhiều app | Thêm sản phẩm chỉ cần thêm route, dùng chung design system, SEO tập trung một domain |
| D-02 | 2026-11-28 | Next.js (App Router) + Tailwind | Astro; HTML thuần; WordPress | SEO tốt, mở rộng được backend/admin trong cùng codebase |
| D-03 | 2026-11-28 | Song ngữ vi/en bằng next-intl từ đầu | Chỉ tiếng Việt; chỉ tiếng Anh | Thêm i18n sau tốn công refactor lớn hơn nhiều |
| D-04 | 2026-11-28 | Có form liên hệ/đăng ký demo và blog | Chỉ trang tĩnh | Yêu cầu nghiệp vụ |
| D-05 | 2026-11-28 | pnpm là package manager duy nhất | npm; yarn | Nhanh, lockfile chặt, sẵn sàng mở rộng monorepo |
| D-06 | 2026-11-28 | Form gửi email (Resend/SMTP) và lưu bản ghi vào Postgres | Chỉ email; Google Sheet | Không mất lead khi email lỗi; admin xem được danh sách |
| D-07 | 2026-11-28 | Admin tự viết: Auth.js + Postgres + Tiptap | Payload CMS; Sanity; Strapi | Người dùng chọn kiểm soát hoàn toàn. Đánh đổi: tốn công hơn (auth, phân quyền, upload, i18n tự làm) |
| D-08 | 2026-11-28 | Hosting: VPS tại Việt Nam, Docker + Nginx, Postgres | Vercel + Neon/Supabase | Dữ liệu trong nước, chi phí cố định. Đánh đổi: tự lo SSL, backup, bảo mật |
| D-09 | 2026-11-28 | Phạm vi admin v1: blog VI/EN, danh sách lead, nội dung trang sản phẩm, 2 vai trò | Page builder | Yêu cầu nghiệp vụ |
| D-10 | 2026-11-28 | Drizzle ORM | Prisma; SQL thuần | Type-safe, nhẹ, migration rõ ràng |
| D-11 | 2026-11-28 | Cấu trúc thư mục feature-based (`src/features/...`) | Layer-based | Thêm sản phẩm/feature không đụng code cũ |
| D-12 | 2026-11-28 | Quy tắc code: TS strict cấm `any`; Zod cho mọi input server; next-intl, không hardcode chữ; Server Component mặc định | Không | Người dùng yêu cầu bắt buộc |
| D-13 | 2026-11-28 | Quy tắc bảo mật/quy trình: kiểm quyền ở server; Tailwind + shadcn/ui không CSS rời; secret chỉ ở `.env`; Conventional Commits; lint + typecheck trước commit | Không | Người dùng yêu cầu bắt buộc |
| D-14 | 2026-11-28 | Quy trình agent: không tự đổi code ngoài phạm vi, không tự đổi công nghệ đã chốt, ưu tiên dùng chung code, code gọn và bảo mật đầy đủ | Không | Người dùng yêu cầu bắt buộc |
| D-15 | 2026-11-28 | Giới hạn CLAUDE.md: 150 dòng | 100; 200 | Mặc định của skill |
| D-16 | 2026-11-28 | Render công khai bằng ISR, revalidate khi admin ghi dữ liệu | SSR; SSG thuần | Nhanh + SEO tốt, không cần build lại khi đăng bài |
| D-17 | 2026-11-28 | Editor: tạo/sửa/xuất bản mọi bài blog; không xem lead; không sửa trang sản phẩm; không quản lý user | Editor chỉ nháp; editor sửa cả sản phẩm | Bảo vệ dữ liệu khách, giảm rủi ro nội dung sản phẩm |
| D-18 | 2026-11-28 | Admin sửa nội dung sản phẩm trong các section cố định (chữ, ảnh, thứ tự) | Chỉ SEO; page builder | Cân bằng linh hoạt và công sức |
| D-19 | 2026-11-28 | ESLint + Prettier | Biome | Rule Next.js đầy đủ, phổ biến |
| D-20 | 2026-11-28 | Mọi tài liệu nằm trong `docs/` (chỉ README.md và CLAUDE.md ở gốc). Cấu trúc theo mẫu người dùng đưa: PLAN, TASK, CURRENT, CHANGELOG, DECISIONS, PRD/; file kỹ thuật và OPEN_QUESTIONS đặt cùng thư mục. CLAUDE.md không dùng `.claude/docs/` | Tách `docs/` và `.claude/docs/` (mặc định của skill) | Người dùng yêu cầu một nơi duy nhất cho tài liệu |
| D-21 | 2026-11-28 | Version thư viện: dùng bản stable mới nhất lúc khởi tạo (Node dùng LTS); tra npm registry, không điền từ trí nhớ; ghi version thật vào package.json, lockfile, CLAUDE.md | Ghim cố định không `^`; người dùng chỉ định từng version | Khớp hệ sinh thái hiện hành; kiểm tra tương thích trước khi khóa |
| D-22 | 2026-11-28 | Test: Vitest (unit) + Playwright (e2e) | Chỉ Vitest; chưa dùng test | Dự án có phân quyền và dữ liệu cá nhân, cần test luồng thật |
| D-23 | 2026-11-28 | Quy ước đặt tên như đề xuất (file kebab-case, component PascalCase, biến camelCase, bảng DB snake_case); tên bằng tiếng Anh, comment bằng tiếng Việt | Comment tiếng Anh | Đội nội bộ đọc tiếng Việt dễ hơn |
| D-24 | 2026-11-28 | Dùng git từ đầu: `git init` nhánh `main`, chưa có remote, Conventional Commits | Chưa dùng git | Cần lịch sử thay đổi và để chặn commit lỗi lint |
| D-25 | 2026-11-28 | Quy ước chuyển phiên đặt trong CLAUDE.md (mục Key Constraints): đầu phiên đọc CURRENT + OPEN_QUESTIONS + PRD; cuối phiên bắt buộc cập nhật CURRENT, TASK, CHANGELOG, và các file khác khi có thay đổi tương ứng | Chỉ ghi trong CURRENT.md | Agent đọc CLAUDE.md đầu tiên nên quy ước phải nằm ở đó để không bị bỏ sót |
| D-26 | 2026-11-28 | Script DB trong package.json: `db:generate` (sinh migration), `db:migrate` (áp dụng), `db:studio` (xem dữ liệu khi dev). Không có `db:seed` ở thời điểm này | Thêm `db:seed`; tên khác | Quy ước phổ biến của Drizzle, tách sinh và áp dụng migration để kiểm tra file trước khi chạy. Cách tạo admin đầu tiên (Q-06) vẫn chưa chốt |
| D-27 | 2026-11-28 | Remote trên GitHub (repo private), quy trình nhánh: `main` luôn chạy được và là nhánh deploy; làm trên nhánh `feat/...`, `fix/...`, `docs/...`, `chore/...` rồi gộp vào `main` qua pull request; không push trực tiếp lên `main`, không force-push | GitLab; chỉ làm local | `main` ổn định, có lịch sử review. URL repo chưa có, khi có thì cấu hình remote; chỉ push khi người dùng yêu cầu |
