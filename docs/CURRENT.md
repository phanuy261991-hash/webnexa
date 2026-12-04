# CURRENT: Trạng thái hiện tại

Cập nhật lần cuối: 2026-12-04

Đọc file này đầu mỗi phiên, sau đó đọc [CLAUDE.md](../CLAUDE.md). Cuối phiên: cập nhật "Trạng thái", "Việc tiếp theo", [TASK.md](TASK.md), và thêm mục vào [CHANGELOG.md](CHANGELOG.md).

## Dự án này là gì

Website giới thiệu **NEXA Med** — phần mềm quản lý phòng khám của NEXA Solution. Tên miền dự kiến `nexamed.vn`. Trang thuần tĩnh, chỉ tiếng Việt, có blog bằng Markdown.

**Đổi hướng ngày 2026-12-04 (D-50 đến D-54):** trước đó dự án là website công ty NEXA Solution dùng Next.js. Người dùng cung cấp brief và mockup riêng cho NEXA Med, chọn Astro và bỏ phần admin. Website NEXA Solution tạm dừng, tài liệu và mockup đã duyệt giữ lại trong git để làm sau.

Chủ dự án muốn agent: hỏi trước khi đổi, tuân thủ quyết định đã chốt, **dựng mockup cho duyệt trước khi code giao diện (D-41)**, ưu tiên dùng chung code, code gọn và bảo mật.

## Trạng thái

- Nhánh `feat/nexamed-astro`. Nhánh `chore/init-nextjs` giữ nguyên dự án Next.js cũ.
- **Đã chạy được**: `pnpm build` ra 5 trang tĩnh, `pnpm lint` sạch, `astro check` 0 lỗi 0 cảnh báo.
- Đã kiểm bằng ảnh chụp thật qua máy chủ preview ở 390px, 768px, 1440px: không cuộn ngang, phông Be Vietnam Pro tải đúng, không lỗi console.
- Trang chủ đủ 16 section theo mockup đã duyệt (`docs/reference/mockup-nexamed-v1.html`).
- Blog: 3 bài mẫu, trang danh sách, trang bài viết, RSS, JSON-LD `BlogPosting` và `BreadcrumbList`.
- SEO: sitemap tự sinh, robots.txt, canonical, Open Graph, JSON-LD `SoftwareApplication` + `FAQPage`.
- `public/nexamed-full.txt`: tài liệu đầy đủ cho khối Hỏi AI đọc.

## Đang chờ người dùng

- **Ba vùng dữ liệu mẫu** (có nhãn cam trên trang, `TODO` trong mã): trích dẫn phòng khám pilot, bảng giá thật, pháp nhân và email. Không đưa trang lên mạng khi chưa có.
- **Sáu ảnh chụp màn hình** từ bản demo 0.9.7. Lưu ý: dữ liệu demo chưa có dòng thuốc trong đơn, phải nhập vài dòng mẫu trước khi chụp bước 04. Không để dữ liệu bệnh nhân thật trong ảnh.
- **Ảnh chia sẻ mạng xã hội** `public/og-default.png` chưa có.
- Link fanpage Facebook thật.

## Việc tiếp theo (chi tiết ở [TASK.md](TASK.md))

1. Chạy Lighthouse trên bản build, chỉnh cho đạt ≥ 90 mobile ở Performance và SEO.
2. Nhận ảnh chụp màn hình, thay sáu khung giữ chỗ, dùng `astro:assets` để tối ưu.
3. Ba trang phụ nếu cần: Tính năng, Bảng giá, Liên hệ.
4. Điền ba vùng dữ liệu thật rồi mới deploy.
5. Chốt nơi deploy (Cloudflare Pages hoặc Netlify đều chạy được vì là trang tĩnh).

## Rủi ro và lưu ý

- **Astro tĩnh không chạy được admin CMS.** Nếu sau này cần người không biết code đăng bài, có ba đường: thêm SSR vào Astro, dùng CMS ngoài như Decap (lưu bài vào git, miễn phí), hoặc dựng app riêng. Ghi rõ ở D-51.
- TypeScript phải giữ `~6.0.3`; `@astrojs/check` chưa hỗ trợ TS 7.
- Schema bài viết bắt buộc đủ trường SEO, thiếu là build lỗi. Đây là chủ ý, không phải lỗi.
- Quầng sáng trang trí (`.glow`) tràn ra ngoài khung là chủ ý, nằm trong phần tử có `overflow: hidden`.
- Mockup NEXA Solution đã duyệt vẫn còn tại https://claude.ai/artifact/2jsNas1RzZdkX2pTksGRAF
- Nhiều tài liệu trong `docs/` vẫn viết cho dự án Next.js cũ (ADMIN_CMS, DATABASE, I18N, SITEMAP, LANDING_PAGE_BLUEPRINT, PRD). Chúng chưa được cập nhật theo hướng mới và chỉ dùng lại khi quay về làm website NEXA Solution.

## Cách tiếp tục phiên mới

1. Đọc CURRENT.md → CLAUDE.md → [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).
2. Xem `docs/reference/BRIEF-nexamed-v1.md` và `mockup-nexamed-v1.html` để biết yêu cầu gốc.
3. Nếu yêu cầu mới trái với [DECISIONS.md](DECISIONS.md), nêu rõ mâu thuẫn và hỏi trước khi làm.
