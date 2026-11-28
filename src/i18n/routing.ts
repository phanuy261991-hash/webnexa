import { defineRouting } from "next-intl/routing";

// Ngôn ngữ hỗ trợ: tiếng Việt (mặc định) và tiếng Anh (xem docs/I18N.md)
export const routing = defineRouting({
  locales: ["vi", "en"],
  defaultLocale: "vi",
});
