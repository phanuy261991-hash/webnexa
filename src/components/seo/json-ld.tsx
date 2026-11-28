type JsonLdProps = { data: Record<string, unknown> };

/**
 * Nhúng dữ liệu có cấu trúc (schema.org) vào trang. Ký tự "<" được escape để
 * dữ liệu không thể đóng thẻ script (chống XSS).
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
