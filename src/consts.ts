/**
 * Thông tin dùng chung toàn site.
 * Các mục đánh dấu TODO là dữ liệu mẫu, phải thay trước khi đưa trang lên mạng
 * (xem docs/reference/BRIEF-nexamed-v1.md, mục "Những chỗ còn là dữ liệu mẫu").
 */

export const SITE = {
  name: "NEXA Med",
  domain: "https://nexamed.vn",
  title: "NEXA Med — Phần mềm quản lý phòng khám",
  description:
    "NEXA Med: phần mềm quản lý phòng khám từ đặt lịch, tiếp nhận, khám bệnh, kê đơn, cận lâm sàng đến thu ngân và kho thuốc. Cài tại phòng khám hoặc trên máy chủ riêng.",
  locale: "vi_VN",
  lang: "vi",
  version: "0.9.7",
  tagline: "Thấu hiểu — Đồng hành — Phát triển",
} as const;

export const CONTACT = {
  hotline: "0975 028 400",
  hotlineHref: "tel:0975028400",
  zalo: "https://zalo.me/0975028400",
  facebook: "#", // TODO: link fanpage thật
  email: null, // TODO: email thật
} as const;

/** Pháp nhân — TODO: điền theo giấy phép trước khi đưa trang lên mạng */
export const COMPANY = {
  name: "Công ty TNHH Giải pháp Công nghệ NEXA",
  taxId: null,
  address: null,
  isPlaceholder: true,
} as const;

export const NAV = [
  { href: "/tinh-nang", label: "Tính năng" },
  { href: "/#trienkhai", label: "Triển khai" },
  { href: "/bang-gia", label: "Bảng giá" },
  { href: "/blog", label: "Bài viết" },
  { href: "/#hoidap", label: "Câu hỏi" },
  { href: "/ve-chung-toi", label: "Về chúng tôi" },
] as const;
