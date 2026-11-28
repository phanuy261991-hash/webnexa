# Changelog

Ghi lại mọi thay đổi của dự án, mới nhất ở trên. Mỗi mục gồm ngày, thay đổi, file bị ảnh hưởng. Thay đổi lớn về hướng đi cũng ghi trong [DECISIONS.md](DECISIONS.md).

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
