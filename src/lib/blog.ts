import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/** Bài đã xuất bản, mới nhất trước. Bài nháp chỉ hiện khi chạy dev. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** Các bài cùng danh mục, trừ chính bài đang đọc. Dùng cho liên kết nội bộ. */
export async function getRelatedPosts(current: Post, limit = 3): Promise<Post[]> {
  const posts = await getPublishedPosts();
  const sameCategory = posts.filter(
    (post) => post.id !== current.id && post.data.category === current.data.category,
  );
  const rest = posts.filter(
    (post) => post.id !== current.id && post.data.category !== current.data.category,
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

/** Danh sách danh mục kèm số bài, bỏ danh mục rỗng. */
export async function getCategories(): Promise<{ name: string; count: number }[]> {
  const posts = await getPublishedPosts();
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.data.category, (counts.get(post.data.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "long" }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().split("T")[0] ?? "";
}

/** Ước lượng thời gian đọc, 200 từ mỗi phút cho tiếng Việt. */
export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
