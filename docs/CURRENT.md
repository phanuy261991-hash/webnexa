# CURRENT: Trạng thái hiện tại

Cập nhật lần cuối: 2026-11-28 (phiên 1)

Đọc file này đầu mỗi phiên, sau đó đọc [CLAUDE.md](../CLAUDE.md). Cuối phiên: cập nhật "Trạng thái", "Việc tiếp theo", [TASK.md](TASK.md), và thêm mục vào [CHANGELOG.md](CHANGELOG.md).

## Bối cảnh dự án

Website cho công ty NEXA Solution, sản phẩm đầu tiên NEXA Med; sau này thêm NEXA Edu, NEXA ERM. Chủ dự án không chỉ định sẵn công nghệ, đã chốt qua trắc nghiệm. Giao tiếp bằng tiếng Việt.

Chủ dự án muốn agent: hỏi trước khi đổi, tuân thủ quyết định đã chốt, ưu tiên dùng chung code, code gọn và bảo mật. Với mục chưa chốt, hỏi dạng trắc nghiệm có giải thích ưu/nhược và đánh dấu phương án đề xuất.

## Trạng thái

- Giai đoạn 0 (chuẩn bị) **đã xong**. Nền dự án chạy được; chưa có nội dung trang thật.
- Đã kiểm chứng: `pnpm build` (các trang dựng tĩnh), `pnpm lint`, `pnpm typecheck`, `pnpm test` (6 test unit), `pnpm test:e2e` (8 test Playwright) — tất cả đều qua. CSS build ra khoảng 7 KB, không chứa màu xám.
- Git: remote `origin` = `github.com/phanuy261991-hash/webnexa` (private). Nhánh `main` mới có tài liệu ban đầu; **toàn bộ mã nguồn nằm ở nhánh `chore/init-nextjs`, chờ gộp vào `main` qua pull request** (T-017).
- Chưa có: nội dung trang thật, Auth.js, Tiptap, schema DB, Dockerfile production.

## Quyết định chính (chi tiết ở [DECISIONS.md](DECISIONS.md))

- Phương án A đầy đủ (D-36): site công khai dạng landing page + admin tự viết có quản lý bài theo danh mục và trình soạn thảo.
- Next.js 16.4.6, React 19.3.1, TypeScript 6.0.3, Tailwind 4.3.5, next-intl 4.16.2, Drizzle 0.45.4, pnpm (D-28).
- **Next 16 khác kiến thức cũ**: dùng `src/proxy.ts` thay `middleware.ts`, `params` là Promise. Đọc `node_modules/next/dist/docs/` trước khi viết code Next.
- Thiết kế sắc nét, cấm xám/bóng mờ/blur (D-31); CSS 3 tầng trong `src/styles/` (D-32); ESLint chặn vi phạm.
- SEO từ đầu (D-33), ưu tiên hiệu suất và hiệu ứng đơn giản (D-34), secret không nằm trong source (D-35).
- Bố cục landing page học từ vttechsolution.com, không sao chép nhận diện (D-38).

## Đang chờ người dùng

- **Duyệt mockup v3**: https://claude.ai/artifact/2jsNas1RzZdkX2pTksGRAF (trang chủ + trang liên hệ). Bản v1 bị chê nhạt và lỗi thời; v3 đã đổi hướng theo D-47.
- **Chờ nhận**: file logo gốc (Q-33), thông tin liên hệ thật (Q-28), ảnh chụp màn hình NEXA Med, số liệu và nhận xét khách hàng thật (Q-29).

## Việc tiếp theo (chi tiết ở [TASK.md](TASK.md))

1. Chốt nhóm câu hỏi cho giai đoạn 1: Q-15 (logo, màu, font, domain), Q-16 (nội dung), Q-22 (từ khóa), Q-25 (section và hiệu ứng), Q-27 (bảng giá), Q-28 (kênh liên hệ), Q-29 (số liệu, khách hàng thật). Không có các mục này thì không dựng được trang thật.
2. Q-26: đường dẫn `/` giữ chuyển theo ngôn ngữ trình duyệt hay luôn về `/vi`.
3. T-102: thay token TẠM trong `src/styles/tokens.css` bằng màu và font thương hiệu.
4. T-103, T-104: layout chung và bộ section dùng chung, theo [LANDING_PAGE_BLUEPRINT.md](LANDING_PAGE_BLUEPRINT.md).
5. T-105 đến T-108: trang chủ, trang NEXA Med, SEO từng trang, đo hiệu suất.

## Rủi ro và lưu ý

- **Nội dung là nút thắt lớn nhất.** Code đã sẵn sàng nhưng chưa có logo, màu, ảnh chụp màn hình NEXA Med, số liệu và nội dung thật. Thiếu các thứ này thì trang chỉ là khung rỗng.
- Phạm vi admin lớn (auth, phân quyền, upload, Tiptap, bộ kiểm tra SEO, danh mục, sửa nội dung sản phẩm). Làm tuần tự theo PLAN, không song song.
- Tự vận hành VPS: tự lo SSL, backup, cập nhật bảo mật (Q-17 đến Q-19, Q-23). Người dùng từng phân vân giữa VPS và hosting thường; D-08 giữ nguyên VPS vì cần Postgres và Node.
- `tokens.css` đang dùng màu TẠM; không coi là màu thương hiệu.
- Ngưỡng trong SEO.md và PERFORMANCE.md là đề xuất, người dùng chưa duyệt (Q-22).
- Bảng `leads` chứa dữ liệu cá nhân: chỉ admin đọc, không log nội dung.
- Mỗi Server Action ghi dữ liệu phải: kiểm quyền → validate Zod → ghi → revalidate ISR.
- Thêm component shadcn phải viết lại theo token; bản mặc định dùng xám, opacity và bóng (D-37).

## Cách tiếp tục phiên mới

1. Đọc CURRENT.md → CLAUDE.md → [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).
2. Đọc PRD và file kỹ thuật theo việc sắp làm (xem "Additional Documentation" trong CLAUDE.md).
3. Nếu yêu cầu mới trái với [DECISIONS.md](DECISIONS.md), nêu rõ mâu thuẫn và hỏi trước khi làm.
