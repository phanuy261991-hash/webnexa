import type { APIContext } from "astro";
import { isNoindexBuild, withBase } from "@/lib/url";

/**
 * robots.txt sinh lúc build để bản xem thử chặn được máy tìm kiếm,
 * còn bản chạy thật trên nexamed.vn thì cho phép và trỏ tới sitemap.
 */
export function GET(context: APIContext) {
  const body = isNoindexBuild
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL(withBase("/sitemap-index.xml"), context.site).href}\n`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
