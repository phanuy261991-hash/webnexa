# HANDOFF — Trang Bảng giá `/bang-gia` — 2026-12-07

**Tóm tắt một câu:** mockup trang bảng giá đã được người dùng duyệt và cách chia gói đã chốt vào `docs/PRICING.md`, nhưng mới code xong file dữ liệu — còn toàn bộ component, trang, và việc gỡ bảng giá khỏi trang chủ.

## 1. Phiên này làm gì

Ba việc, theo thứ tự:

1. **Đổi màu (xong, đã lên trang thật).** Người dùng chê web quá nhiều mảng tối. Dựng mockup ba hướng, chọn hướng B (teal), rồi chê quá sáng, cuối cùng chốt mức giữa: token `--color-band` `#12332c`. Sau đó rút tiếp còn **hai băng đậm mỗi trang** (chỉ đầu trang và chân trang). Ghi ở D-57 và D-58.
2. **Khối "Dùng thử 15 ngày" (xong, đã lên trang thật).** Dựng mockup A/B/C, người dùng chọn A: hai cột, thẻ trắng bốn bước dọc. PR #4 đã merge.
3. **Trang bảng giá (đang làm dở).** Nghiên cứu source `C:\Projects\NEXAMed`, phân nhóm NEXA Core và các nhóm mở rộng, hỏi người dùng bốn quyết định, dựng mockup máy tính + điện thoại, người dùng duyệt. Mới code được file dữ liệu.

## 2. Trạng thái code

| Mục | Trạng thái |
|---|---|
| Nhánh | `feat/pricing-page`, cắt từ `feat/trial-two-col` |
| So với `origin/main` | **Không có commit nào vượt trước** — `7e27874` đã vào `main` qua PR #4 |
| `origin/main` | `ee223a7` |
| Chưa commit | `docs/PRICING.md`, `src/data/pricing.ts` (hai file mới) |
| `pnpm lint` | sạch |
| `pnpm check` | 0 lỗi, 0 cảnh báo |
| Máy chủ dev | đã tắt |
| Bản xem thử | đã deploy, có đủ phần đổi màu và khối dùng thử mới |

Không có migration, không có dependency mới, không có biến môi trường mới.

## 3. Việc còn lại, theo thứ tự

### 3.1. Dựng các component (ước 60–80 phút)

Theo mockup đã duyệt, mỗi section một file trong `src/components/pricing/`:

| File | Nội dung | Nguồn dữ liệu |
|---|---|---|
| `PlanCards.astro` | Ba thẻ gói, thẻ giữa có nhãn "Phổ biến nhất" | `plans`, `PRICING_IS_PLACEHOLDER` |
| `CoreBlock.astro` | Hai cột: chữ bên trái, tám ô NEXA Core bên phải | `coreFeatures` |
| `CompareTable.astro` | Bảng ba cột + chú thích ký hiệu | `compareRows`, `plans` |
| `AddOnList.astro` | Lưới hai cột các mục bật thêm | `addOns` |
| `DeployOptions.astro` | Ba thẻ cách cài, SaaS gắn nhãn "Sắp có" | `deployOptions` |

Câu hỏi thường gặp **dùng lại** `src/components/feature/FaqList.astro` (nhận `{ heading, faqs }`, `PriceFaq` khớp cấu trúc nên không cần import kiểu).

Lưu ý khi dựng:

- `CompareTable` dưới 860px phải **tách thành ba khối xếp dọc theo gói**, không cuộn ngang. Mockup điện thoại đã vẽ sẵn cách này.
- Ba thẻ gói nên dùng `flex-direction: column` và đẩy nút xuống đáy để ba nút thẳng hàng. Mockup chưa làm, nhìn lệch.
- Chỉ dùng token màu, cấm mã màu thẳng.

### 3.2. Dựng trang `src/pages/bang-gia.astro` (ước 20 phút)

- `BaseLayout` với `navOnDark`, `PageHero` (có khe `aside` cho thẻ "Giá đã gồm", khe `actions` cho hai nút).
- JSON-LD: `BreadcrumbList` + `FAQPage`. **Không** thêm `Offer`/`Product` vì giá còn là số giả định — khai giá giả vào dữ liệu có cấu trúc là sai.
- Nhãn cam `.mau` ngay trên ba thẻ gói khi `PRICING_IS_PLACEHOLDER`.

### 3.3. Gỡ bảng giá khỏi trang chủ (ước 15 phút)

- `git rm src/components/home/Pricing.astro`
- Bỏ import và thẻ `<Pricing />` trong `src/pages/index.astro`
- Đổi **năm** chỗ đang trỏ `/#gia` sang `/bang-gia`:
  - `src/consts.ts` — mục NAV
  - `src/components/Footer.astro:59`
  - `src/pages/404.astro:34`
  - `src/pages/tinh-nang/index.astro:37`
  - `src/components/home/TrialCta.astro` — nút "Xem bảng giá" (hiện là `href="#gia"`, phải bọc `withBase()`)

### 3.4. Sửa `public/nexamed-full.txt` (ước 15 phút)

Mục 9 đang mô tả một mức giá duy nhất ("Một phòng khám, mua đứt: khoảng 25.000.000 đ" và "Thêm chi nhánh: khoảng 8.000.000 đ"). Phải viết lại theo ba gói cho khớp trang. Bỏ dòng "Thêm chi nhánh 8.000.000 đ" vì gói Chuỗi đã chuyển sang dạng liên hệ.

### 3.5. Kiểm tra và tài liệu (ước 30 phút)

- `pnpm lint`, `pnpm check`, `pnpm format`
- `pnpm build` rồi `preview`, chụp ảnh thật ở 390 / 768 / 1440px, xác nhận không cuộn ngang
- Lighthouse `/bang-gia`: accessibility và SEO phải 100
- Kiểm canonical và sitemap trên HTML đã build
- Cập nhật `docs/SITEMAP.md` (đổi `/bang-gia` từ `[ ]` sang `[x]`, bỏ neo `#gia` khỏi danh sách neo trang chủ), `CURRENT.md`, `TASK.md`, `CHANGELOG.md`
- Commit theo Conventional Commits, push, **chờ người dùng yêu cầu** rồi mới tạo PR

## 4. Quyết định đã chốt, đừng hỏi lại

Người dùng đã trả lời bốn câu hỏi trong phiên này:

| Việc | Chốt |
|---|---|
| Tên ba gói | Phòng mạch / Phòng khám / Chuỗi phòng khám |
| Gói thấp nhất | NEXA Core + Kho thuốc và Vật tư |
| Gói Chuỗi | Dạng liên hệ, **không ghi giá** |
| Cách trình bày | Ba thẻ gói, bảng so sánh bên dưới |

Chi tiết đầy đủ cách chia gói: **`docs/PRICING.md`** — đó là nguồn sự thật, sửa ở đó trước rồi mới sửa `src/data/pricing.ts`.

## 5. Rủi ro và chỗ cần cẩn thận

| Việc | Rủi ro | Cách xử lý |
|---|---|---|
| Giá trên trang | Giá gói Phòng khám (25.000.000 đ) là **số giả định**, hai gói kia chưa có số | Giữ `PRICING_IS_PLACEHOLDER = true` và nhãn cam. **Không đưa trang lên tên miền thật khi chưa có giá thật** |
| Gói Chuỗi | Source NEXAMed ghi "Chưa bật chi nhánh thứ 2 ở khách thật" | Đã để dạng liên hệ, không nhận đăng ký. Hỏi lại người dùng trước khi đổi |
| Giới hạn người dùng | Phần mềm **không** khoá theo số tài khoản | Câu chữ phải là "phù hợp 1–5 người dùng", không được viết "tối đa 5 người dùng" |
| Ba ranh giới do kinh doanh | Xem mục 9 của `docs/PRICING.md` | Đừng trình bày chúng như ràng buộc kỹ thuật |
| `N-02` trong OPEN_QUESTIONS | Đang trỏ tới file sắp bị xoá | Đã sửa sang `src/data/pricing.ts` trong phiên này |

## 6. Tài nguyên

- **Mockup** (bảng `BangGia.dc.html` và `BangGiaMobile.dc.html` ở cuối canvas): https://claude.ai/artifact/VwMf76ds4Y4a5FRJrqgcsP
- **Bản xem thử**: https://phanuy261991-hash.github.io/webnexa/
- **Source phần mềm** dùng để phân nhóm chức năng: `C:\Projects\NEXAMed` — đọc `CLAUDE.md` (phạm vi v1), `docs/Deploy.md` phần 0.1 (vì sao chuỗi cần hạ tầng tập trung), `apps/web/src/shared/layout/Sidebar.tsx` (menu thật), `packages/shared/src/*.ts` (các công tắc `*Enabled`)
- **Quyết định liên quan**: D-57 và D-58 (màu), D-59 (tách trang bảng giá)
- PR đã merge trong phiên: #2 đổi màu, #3 hai băng đậm, #4 khối dùng thử

## 7. Lệnh để bắt đầu phiên sau

```bash
cd C:/Projects/webNexamed
git switch feat/pricing-page
git fetch origin && git rebase origin/main   # nếu main đã đi tiếp
pnpm install
pnpm dev                                      # http://localhost:4321
```

Đọc trước: `docs/CURRENT.md` → `docs/PRICING.md` → `docs/OPEN_QUESTIONS.md`.
