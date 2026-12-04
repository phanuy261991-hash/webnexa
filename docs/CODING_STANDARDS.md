# Coding Standards

Bổ sung chi tiết cho phần Key Constraints trong [CLAUDE.md](../CLAUDE.md). Nếu mâu thuẫn, CLAUDE.md ưu tiên. Viết lại 2026-12-04 cho dự án Astro tĩnh (D-50 đến D-54).

## Quy ước đặt tên

- File component: `PascalCase.astro` (`FeatureGrid.astro`). File khác và thư mục: `kebab-case` (`blog.ts`, `content.config.ts`).
- Biến, hàm: `camelCase`. Hằng số cấp module: `UPPER_SNAKE_CASE` (`SITE`, `CONTACT`). Type, interface: `PascalCase`.
- Tên file, biến, hàm, type viết bằng tiếng Anh. Comment viết bằng tiếng Việt, chỉ giải thích *vì sao*, không mô tả lại code.
- Slug bài viết: chữ thường, gạch nối, không dấu (xem [SEO.md](SEO.md) mục 3).

## Cấu trúc component

- Mỗi section trang chủ là một file trong `src/components/home/`; ghép ở `src/pages/index.astro`. Không nhồi nhiều section vào một file.
- Dữ liệu lặp lại (bước, tính năng, câu hỏi) khai thành mảng trong phần frontmatter rồi `.map()`, không viết tay nhiều lần trong HTML.
- Thông tin dùng chung (tên, hotline, link, nhãn mẫu) đặt ở `src/consts.ts`, không rải số điện thoại hay link trong nhiều file.
- Hàm dùng từ hai nơi trở lên chuyển vào `src/lib/`.
- Trước khi viết mới: tìm trong `src/components`, `src/lib` xem có thứ tương tự chưa.

## TypeScript

- Strict. Cấm `any` và `@ts-ignore`; ngoại lệ phải có comment nêu lý do.
- Props của component khai bằng `interface Props`.
- Import `z` từ `zod`, không từ `astro:content` (đã deprecated).
- TypeScript giữ `~6.0.3`, không nâng lên 7 vì `@astrojs/check` chưa hỗ trợ.

## CSS và Tailwind

- Ba tầng `tokens.css` → `base.css` → `components.css`, gộp ở `global.css`. Style riêng của một section đặt trong `<style>` của chính component.
- Màu, bán kính, phông chỉ lấy từ token (`var(--color-teal)`), không viết thẳng mã màu trong component.
- Không dùng thuộc tính `style=""` tuỳ tiện; dùng class.
- Hiệu ứng chỉ CSS, tôn trọng `prefers-reduced-motion`. Không thêm thư viện animation.
- Chi tiết thiết kế: [DESIGN_PRINCIPLES.md](DESIGN_PRINCIPLES.md).

## JavaScript phía trình duyệt

Mặc định không có. Chỉ thêm khi thật cần và phải nhỏ: hiện tại chỉ có hiệu ứng hiện dần khi cuộn (IntersectionObserver, tắt khi `prefers-reduced-motion`) và nút sao chép. Menu và hỏi đáp dùng `<details>`, không cần JS. Nội dung chính không được dựng bằng JS.

## Xử lý lỗi và log

- Không nuốt lỗi bằng `catch {}` rỗng.
- Cấm `console.log`; chỉ cho phép `console.warn` và `console.error` (ESLint chặn).
- Không để code chết hay `TODO` không rõ chủ. `TODO` hợp lệ duy nhất là mục dữ liệu mẫu trong `src/consts.ts` đã ghi ở [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).

## Kiểm tra trước khi commit

- `pnpm lint` và `pnpm check` phải đạt. Husky chạy lint-staged; commitlint kiểm tra thông điệp commit.
- Commit theo Conventional Commits; một commit làm một việc; commit tài liệu cùng thay đổi code.
- Lint/format đã chốt: ESLint + Prettier (không thêm Biome).
- Đổi giao diện hoặc SEO: `pnpm build` rồi kiểm HTML trong `dist/` theo checklist [SEO.md](SEO.md) mục 6; chụp ảnh qua `pnpm preview` ở 360, 390, 768, 1024, 1440px, bảo đảm không cuộn ngang.
- Dự án chưa có test tự động ngoài Playwright chụp ảnh; không tự thêm khung test mới khi chưa hỏi người dùng.
