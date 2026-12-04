# NEXA Med — Website

Website giới thiệu phần mềm quản lý phòng khám **NEXA Med**, do NEXA Solution phát triển. Tên miền dự kiến: `nexamed.vn`.

**Trạng thái:** trang chủ và blog đã dựng xong, chạy được. Chưa có ảnh chụp màn hình thật và chưa điền ba vùng dữ liệu mẫu (xem bên dưới).

## Công nghệ

Astro 7 xuất HTML tĩnh, Tailwind CSS 4, phông Be Vietnam Pro. Không dùng React, không database, không admin — trang gần như toàn nội dung tĩnh nên không cần.

## Chạy dự án

```bash
pnpm install
pnpm dev        # máy chủ phát triển
pnpm build      # xuất HTML tĩnh vào dist/
pnpm preview    # xem thử bản đã build
pnpm lint       # ESLint
pnpm check      # astro check, kiểm tra kiểu dữ liệu
pnpm format     # Prettier
```

Cần Node.js 22.23.4 trở lên.

## Cấu trúc

```
src/
  pages/
    index.astro            trang chủ, ghép 16 section
    blog/index.astro       danh sách bài viết
    blog/[...slug].astro   trang bài viết
    rss.xml.ts             nguồn RSS
  components/
    Nav.astro  Footer.astro  Seo.astro
    home/                  mỗi section trang chủ là một component
  content/blog/            bài viết dạng Markdown
  layouts/BaseLayout.astro
  styles/                  tokens → base → components → global
  consts.ts                thông tin dùng chung, các mục TODO
public/
  nexamed-full.txt         tài liệu đầy đủ cho khối Hỏi AI
  favicon.svg
docs/reference/            brief và mockup gốc đã duyệt
```

## Viết bài mới

Tạo một file `.md` trong `src/content/blog/`. Tên file là đường dẫn trên web.

```markdown
---
title: "Tiêu đề bài, 10 đến 90 ký tự"
description: "Mô tả cho thẻ meta, 70 đến 170 ký tự"
pubDate: 2026-12-04
category: "Quy định" # hoặc Vận hành, Hướng dẫn, Sản phẩm
keyword: "từ khóa chính"
tags: ["thẻ 1", "thẻ 2"]
draft: false
---

Nội dung bài viết.
```

Các trường trên là **bắt buộc** và được kiểm tra khi build. Thiếu hoặc sai độ dài thì build dừng ngay, nên bài đăng lên luôn đủ dữ liệu cho SEO.

Đặt `draft: true` để bài chỉ hiện khi chạy `pnpm dev`, không lên bản thật.

## Ba vùng còn là dữ liệu mẫu

**Không đưa trang lên mạng khi ba vùng này chưa có dữ liệu thật.** Chúng được đánh dấu bằng nhãn cam trên trang và bằng `TODO` trong mã nguồn.

| Vùng | Sửa ở đâu |
|---|---|
| Trích dẫn phòng khám | `src/components/home/Testimonial.astro` |
| Bảng giá | `src/components/home/Pricing.astro` |
| Pháp nhân và email | `src/consts.ts` |

Sau khi điền, đặt `isPlaceholder: false` để nhãn cam biến mất.

## Bản xem thử trên GitHub Pages

Mỗi lần push lên `main`, workflow `.github/workflows/deploy.yml` tự build và đăng lên `https://phanuy261991-hash.github.io/webnexa/`. Bản này **chặn Google** vì còn dữ liệu mẫu.

Thiết lập một lần: repo → **Settings → Pages → Source = GitHub Actions** (không chọn Deploy from a branch).

Xem thử cục bộ đúng như trên GitHub:

```powershell
$env:SITE_URL='https://phanuy261991-hash.github.io'; $env:BASE_PATH='/webnexa'; $env:PUBLIC_NOINDEX='true'
pnpm build; pnpm preview   # mở http://localhost:4321/webnexa/
```

## Ảnh chụp màn hình cần thay

Sáu khung giữ chỗ trong trang chủ cần ảnh thật từ bản demo 0.9.7: màn hình Tổng quan, Tiếp nhận, Khám bệnh, chỉ định cận lâm sàng, kê đơn, Thu ngân.

Khi chụp: không để tên thật, số căn cước, số thẻ bảo hiểm hay chẩn đoán thật. Chụp rộng tối thiểu 2560px rồi xuất WebP.

## Tài liệu

Quy ước làm việc và các quyết định nằm trong [CLAUDE.md](CLAUDE.md) và thư mục [docs/](docs/).
