# SITEMAP: Sơ đồ trang đề xuất

**Trạng thái: ĐÃ DUYỆT 2026-11-28 (D-42).** Đường dẫn dịch theo ngôn ngữ (D-43): `/vi/lien-he` ↔ `/en/contact`, `/vi/san-pham/nexa-med` ↔ `/en/products/nexa-med`. Cách gom nhóm menu học từ vttechsolution.com (xem [LANDING_PAGE_BLUEPRINT.md](LANDING_PAGE_BLUEPRINT.md)), có sửa các lỗi đã phân tích.

Ký hiệu: **[1]** làm đợt này · **[2]** đợt sau · **[?]** chưa chốt, cần người dùng quyết

## 1. Toàn bộ sơ đồ

```
/                                    → tự chuyển sang /vi hoặc /en (Q-26)
│
├─ /[locale]                         TRANG CHỦ                          [1]
│
├─ SẢN PHẨM  (menu xổ xuống)
│  ├─ /san-pham/nexa-med             NEXA Med · Tổng quan               [2]
│  │  ├─ /san-pham/nexa-med/tinh-nang   Tính năng                       [2] [?]
│  │  └─ /san-pham/nexa-med/bang-gia    Bảng giá                        [2] [?]
│  ├─ /san-pham/nexa-edu             NEXA Edu                           [2]
│  └─ /san-pham/nexa-erm             NEXA ERM                           [2]
│
├─ GIẢI PHÁP  (menu xổ xuống, theo đối tượng khách hàng)            [2] [?]
│  ├─ /giai-phap/phong-kham          Phòng khám đa khoa
│  ├─ /giai-phap/nha-khoa            Nha khoa
│  └─ /giai-phap/...                 (danh sách chưa chốt)
│
├─ TÀI NGUYÊN  (menu xổ xuống)
│  ├─ /blog                          Blog · danh sách bài               [2]
│  │  ├─ /blog/danh-muc/<slug>       Trang danh mục                     [2]
│  │  └─ /blog/<slug>                Bài viết                           [2]
│  ├─ /faq                           Câu hỏi thường gặp                 [2]
│  └─ /huong-dan                     Hướng dẫn sử dụng                  [2] [?]
│
├─ VỀ CHÚNG TÔI  (menu xổ xuống)
│  ├─ /ve-chung-toi                  Giới thiệu công ty                 [2]
│  ├─ /khach-hang                    Khách hàng tiêu biểu               [2] [?]
│  └─ /tuyen-dung                    Tuyển dụng                         [2] [?]
│
├─ /lien-he                          LIÊN HỆ · nút CTA riêng trên header [1]
│  └─ /lien-he/cam-on                Trang cảm ơn · noindex             [1]
│
├─ PHÁP LÝ  (chỉ ở footer, không lên menu)
│  ├─ /chinh-sach-bao-mat            Chính sách bảo mật                 [2]
│  ├─ /dieu-khoan-su-dung            Điều khoản sử dụng                 [2]
│  └─ /cookie                        Chính sách cookie                  [2] [?]
│
├─ /admin                            TRANG QUẢN TRỊ · noindex, không vào sitemap.xml
│  ├─ /admin/login                   Đăng nhập                          [2]
│  ├─ /admin/bai-viet                Quản lý bài viết                   [2]
│  ├─ /admin/danh-muc                Quản lý danh mục                   [2]
│  ├─ /admin/lien-he                 Danh sách khách đăng ký · chỉ admin [2]
│  ├─ /admin/noi-dung                Sửa nội dung trang sản phẩm · chỉ admin [2]
│  └─ /admin/nguoi-dung              Quản lý tài khoản · chỉ admin      [2]
│
└─ Tệp hệ thống
   ├─ /sitemap.xml                   tự sinh                            [1] đã có
   ├─ /robots.txt                    tự sinh, chặn /admin và /api       [1] đã có
   └─ /404                           trang không tồn tại                [1]
```

## 2. Menu chính trên header

| Nhóm | Kiểu | Nội dung |
|---|---|---|
| Sản phẩm | Menu xổ xuống | NEXA Med (Tổng quan, Tính năng, Bảng giá); sau này NEXA Edu, NEXA ERM |
| Giải pháp | Menu xổ xuống | Theo đối tượng khách hàng (chưa chốt danh sách) |
| Tài nguyên | Menu xổ xuống | Blog, FAQ, Hướng dẫn sử dụng |
| Về chúng tôi | Menu xổ xuống | Giới thiệu, Khách hàng, Tuyển dụng |
| Liên hệ | **Nút CTA**, không phải menu | Trỏ thẳng tới `/lien-he` |

Bên phải header: nút chuyển ngôn ngữ (VI / EN).

## 3. Khác gì so với trang tham khảo

| vttechsolution.com | NEXA Solution | Lý do |
|---|---|---|
| Blog, Liên hệ, FAQ nằm trong menu "Về VTTech" | Tài nguyên và Liên hệ tách riêng; Liên hệ là nút CTA | Chôn Liên hệ trong menu làm giảm lượt liên hệ |
| Menu cha dùng `javascript:;` | Menu cha là liên kết thật hoặc `<button>` đúng ngữ nghĩa | Máy tìm kiếm không theo được `javascript:;` |
| Có cả `/` và `/trang-chu` | Trang chủ chỉ một URL | Tránh trùng nội dung |
| Sản phẩm ở gốc: `/phan-mem-nha-khoa` | Gom dưới `/san-pham/...` | Thêm sản phẩm không làm rối thư mục gốc |
| Trang pháp lý có trên menu | Chỉ ở footer | Giữ menu gọn |
| Chỉ tiếng Việt | Song ngữ, có hreflang | Yêu cầu dự án |

## 4. Footer

Bốn cột: **Sản phẩm** · **Giải pháp** · **Công ty** (Giới thiệu, Blog, Tuyển dụng, Liên hệ) · **Liên hệ** (điện thoại, email, địa chỉ, Zalo, giờ làm việc). Dưới cùng: tên công ty, mã số thuế, bản quyền, các trang pháp lý, mạng xã hội.

## 5. Bảng đường dẫn hai ngôn ngữ (D-43)

| Trang | Tiếng Việt | Tiếng Anh |
|---|---|---|
| Trang chủ | `/vi` | `/en` |
| Liên hệ | `/vi/lien-he` | `/en/contact` |
| Cảm ơn | `/vi/lien-he/cam-on` | `/en/contact/thank-you` |
| Sản phẩm | `/vi/san-pham/nexa-med` | `/en/products/nexa-med` |
| Giải pháp | `/vi/giai-phap/<slug>` | `/en/solutions/<slug>` |
| Blog | `/vi/blog` | `/en/blog` |
| Về chúng tôi | `/vi/ve-chung-toi` | `/en/about` |

Khai báo bằng `pathnames` của next-intl trong `src/i18n/routing.ts`. Mỗi trang vẫn có canonical và hreflang trỏ đúng cặp.

## 6. Mục khác chưa chốt

- **Q-27:** NEXA Med tách thành ba trang (Tổng quan, Tính năng, Bảng giá) như vttech, hay gộp một trang dài? Có công khai bảng giá không?
- Đối tượng đã chốt (D-44): phòng khám đa khoa, phòng mạch tư, phòng khám chuyên khoa nhỏ. Cần chốt tên và slug từng trang trong nhóm "Giải pháp".
- Có làm trang Hướng dẫn sử dụng, Khách hàng, Tuyển dụng, Cookie không.
