import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPublishedPosts } from "@/lib/blog";
import { SITE } from "@/consts";
import { withBase } from "@/lib/url";

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: `Bài viết · ${SITE.name}`,
    description:
      "Quy định ngành y tế, kinh nghiệm vận hành phòng khám và hướng dẫn dùng phần mềm quản lý phòng khám.",
    site: context.site ?? SITE.domain,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: [post.data.category, ...post.data.tags],
      link: withBase(`/blog/${post.id}`),
    })),
    // Không thêm dấu / cuối đường dẫn để khớp canonical và sitemap
    trailingSlash: false,
    customData: "<language>vi-VN</language>",
  });
}
