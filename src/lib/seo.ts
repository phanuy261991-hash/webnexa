import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { publicEnv } from "./env";

const SITE_NAME = "NEXA Solution";

// Mã locale theo chuẩn Open Graph
const ogLocale: Record<string, string> = { vi: "vi_VN", en: "en_US" };

/** URL tuyệt đối của một đường dẫn theo locale (path bắt đầu bằng "/"). */
export function localizedUrl(locale: string, path: string): string {
  const suffix = path === "/" ? "" : path;
  return `${publicEnv.NEXT_PUBLIC_SITE_URL}/${locale}${suffix}`;
}

/** Bản đồ hreflang cho mọi ngôn ngữ, kèm x-default trỏ về ngôn ngữ mặc định. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(
      routing.locales.map((l) => [l, localizedUrl(l, path)]),
    ),
    "x-default": localizedUrl(routing.defaultLocale, path),
  };
}

type BuildMetadataInput = {
  locale: string;
  /** Đường dẫn không gồm locale, bắt đầu bằng "/" (ví dụ "/", "/blog/ten-bai"). */
  path: string;
  title: string;
  description: string;
  /** Ảnh chia sẻ (URL tuyệt đối hoặc đường dẫn gốc). */
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

/**
 * Metadata chuẩn SEO cho MỌI trang công khai: title, description, canonical, hreflang,
 * Open Graph, Twitter. Trang không được tự viết metadata rời rạc (xem docs/SEO.md).
 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
  noindex = false,
}: BuildMetadataInput): Metadata {
  const url = localizedUrl(locale, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: ogLocale[locale],
      type,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
