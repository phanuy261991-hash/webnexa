import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageAlternates, localizedUrl } from "@/lib/seo";

// Danh sách trang tĩnh công khai. Thêm trang mới vào đây khi tạo route (nexa-med, contact...).
// Bài blog sẽ được nối từ database khi làm blog (giai đoạn 4).
const staticPaths = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
