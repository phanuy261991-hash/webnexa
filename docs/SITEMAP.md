# SITEMAP: Sơ đồ trang nexamed.vn

Cập nhật 2026-12-04 theo hướng mới (D-50 đến D-54): website riêng cho NEXA Med, Astro tĩnh, chỉ tiếng Việt.

> Sơ đồ cũ của website công ty NEXA Solution nằm trong lịch sử git, nhánh `chore/init-nextjs`. Khi quay lại làm site công ty thì lấy từ đó.

Ký hiệu: **[x]** đã dựng · **[~]** đang làm dở · **[ ]** chưa làm · **[?]** chưa chốt có làm hay không

## 1. Sơ đồ

```
/                                   TRANG CHỦ                          [x]
│
│   Trang chủ là một trang dài gồm 16 section, các mục menu là neo
│   trong trang chứ không phải trang riêng:
│     #luongkham    Luồng khám 5 bước
│     #tinhnang     Tính năng
│     #trienkhai    Ba cách triển khai
│     #dungthu      Dùng thử 15 ngày
│     #hoidap       Câu hỏi thường gặp
│     (đã chuyển sang trang riêng: /ve-chung-toi, /bang-gia)
│
├─ /blog                            DANH SÁCH BÀI VIẾT                 [x]
│  └─ /blog/<slug>                  BÀI VIẾT                           [x]
│
├─ /tinh-nang                       Trang tổng hợp tính năng           [x]
│  ├─ /tinh-nang/dat-lich-tiep-nhan  Đặt lịch và tiếp nhận              [x]
│  ├─ /tinh-nang/kham-benh           Khám bệnh và bệnh án điện tử       [x]
│  ├─ /tinh-nang/can-lam-sang        Cận lâm sàng                       [x]
│  ├─ /tinh-nang/ke-don-dieu-tri     Kê đơn và điều trị                 [x]
│  ├─ /tinh-nang/thu-ngan-so-quy     Thu ngân và sổ quỹ                 [x]
│  ├─ /tinh-nang/kho-thuoc           Kho thuốc và vật tư                [x]
│  ├─ /tinh-nang/lich-lam-viec       Lịch làm việc nhân sự              [x]
│  ├─ /tinh-nang/nhieu-chi-nhanh     Nhiều chi nhánh và phân quyền      [x]
│  └─ /tinh-nang/bao-cao             Tổng quan và báo cáo               [x]
├─ /ve-chung-toi                    Về chúng tôi (thay khối #congty)    [x]
├─ /bang-gia                        Bảng giá (ba gói, D-59)            [x]
├─ /lien-he                         Liên hệ                            [ ]
│
└─ Tệp hệ thống
   ├─ /sitemap-index.xml            tự sinh bởi @astrojs/sitemap       [x]
   ├─ /sitemap-0.xml                tự sinh                            [x]
   ├─ /rss.xml                      nguồn RSS cho blog                 [x]
   ├─ /robots.txt                   trỏ tới sitemap                    [x]
   ├─ /nexamed-full.txt             tài liệu cho khối Hỏi AI           [x]
   └─ /favicon.svg                                                     [x]
```

## 2. Sitemap kỹ thuật

Sinh tự động khi build, không phải viết tay. Thêm trang mới hay bài viết mới là tự có trong sitemap.

Cấu hình ở `astro.config.mjs`:

```js
integrations: [sitemap({ filter: (page) => !page.includes("/cam-on") })]
```

Bộ lọc loại trừ trang cảm ơn sau khi gửi form, vì trang đó không nên được lập chỉ mục. Hiện chưa có trang nào bị loại.

Kiểm tra sau mỗi lần build:

```bash
pnpm build
cat dist/sitemap-0.xml
```

Hiện có 5 URL: trang chủ, trang danh sách blog, và 3 bài viết.

## 3. Quy tắc khi thêm trang

- Trang mới đặt trong `src/pages/`, tên file là đường dẫn. Sitemap tự nhận.
- Mọi trang phải đi qua `BaseLayout` để có đủ thẻ SEO; không tự viết `<head>` rời rạc.
- Đặt `noindex` cho trang không nên lập chỉ mục, và thêm vào bộ lọc trong `astro.config.mjs`.
- URL chữ thường, gạch nối, không dấu. Đổi đường dẫn sau khi đã lên mạng thì phải làm chuyển hướng 301.
- Trang mới nên có ít nhất một liên kết trỏ tới từ trang chủ hoặc menu.

## 4. Chưa chốt

- Ba trang phụ (Tính năng, Bảng giá, Liên hệ) có làm hay không. Brief nói "làm sau". Hiện nội dung của chúng đã nằm trong trang chủ dưới dạng section.
- Trang liên hệ có form hay chỉ hiện hotline và Zalo. Trang tĩnh không tự xử lý form, nếu cần gửi thì phải dùng dịch vụ ngoài.
- Trang danh mục riêng cho blog (`/blog/danh-muc/<slug>`) nếu số bài tăng lên.
