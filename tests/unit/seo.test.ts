import { describe, expect, it } from "vitest";
import { buildMetadata, languageAlternates, localizedUrl } from "@/lib/seo";

describe("seo", () => {
  it("localizedUrl ghép locale và đường dẫn đúng", () => {
    expect(localizedUrl("vi", "/")).toBe("http://localhost:3000/vi");
    expect(localizedUrl("en", "/blog/bai-viet")).toBe(
      "http://localhost:3000/en/blog/bai-viet",
    );
  });

  it("hreflang có đủ vi, en và x-default trỏ về ngôn ngữ mặc định", () => {
    const langs = languageAlternates("/");
    expect(Object.keys(langs).sort()).toEqual(["en", "vi", "x-default"]);
    expect(langs["x-default"]).toBe(langs.vi);
  });

  it("buildMetadata có canonical, Open Graph và không noindex mặc định", () => {
    const meta = buildMetadata({
      locale: "en",
      path: "/",
      title: "T",
      description: "D",
    });
    expect(meta.alternates?.canonical).toBe("http://localhost:3000/en");
    expect(meta.openGraph).toMatchObject({ locale: "en_US", title: "T" });
    expect(meta.robots).toBeUndefined();
  });

  it("noindex được bật khi yêu cầu", () => {
    const meta = buildMetadata({
      locale: "vi",
      path: "/",
      title: "T",
      description: "D",
      noindex: true,
    });
    expect(meta.robots).toEqual({ index: false, follow: false });
  });
});
