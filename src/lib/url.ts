/**
 * Thêm tiền tố đường dẫn gốc (base) vào liên kết nội bộ.
 * Trên nexamed.vn base rỗng nên không đổi gì. Trên bản xem thử GitHub Pages
 * (phanuy261991-hash.github.io/webnexa) base là "/webnexa", nếu không thêm thì
 * mọi liên kết bắt đầu bằng "/" sẽ trỏ ra ngoài trang.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${base}${path}`;
}

/** Bản xem thử: chặn máy tìm kiếm lập chỉ mục dữ liệu mẫu */
export const isNoindexBuild = import.meta.env.PUBLIC_NOINDEX === "true";

/**
 * Liên kết trong bài Markdown viết dạng "/blog/..." hay "/#dungthu". Astro không tự thêm base
 * cho chúng nên thêm vào HTML đã dựng. Khi base rỗng thì giữ nguyên.
 */
export function withBaseInHtml(html: string): string {
  if (!base) return html;
  return html.replace(/href="\/(?!\/)/g, `href="${base}/`);
}
