import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

/**
 * Bài viết nằm trong src/content/blog dưới dạng Markdown.
 * Mỗi bài là một file, tên file chính là slug trên URL.
 * Schema dưới đây bắt buộc các trường cần cho SEO, thiếu là build lỗi ngay.
 */
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      // Tiêu đề hiển thị và dùng cho thẻ title
      title: z.string().min(10).max(90),
      // Mô tả cho thẻ meta description và trang danh sách
      description: z.string().min(70).max(170),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // Danh mục để nhóm bài và tạo liên kết nội bộ
      category: z.enum(["Quy định", "Vận hành", "Hướng dẫn", "Sản phẩm"]),
      // Từ khóa chính, dùng để tự kiểm tra bài có bám chủ đề không
      keyword: z.string().min(3),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      author: z.string().default("NEXA Solution"),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
