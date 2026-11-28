# Coding Standards

Bổ sung chi tiết cho phần Key Constraints trong CLAUDE.md. Nếu mâu thuẫn, CLAUDE.md ưu tiên.

## Quy ước đặt tên (đã duyệt, D-23)

- File và thư mục: `kebab-case` (ví dụ `post-form.tsx`, `features/blog`).
- Component React, type, interface: `PascalCase`. Hàm, biến: `camelCase`. Hằng số cấp module: `UPPER_SNAKE_CASE`.
- Bảng và cột DB: `snake_case`. Schema Zod: hậu tố `Schema` (ví dụ `createPostSchema`).
- Server Action: động từ + danh từ (`createPost`, `deleteLead`), đặt trong file `actions.ts` của feature.
- Tên file, biến, hàm, type viết bằng tiếng Anh. Comment viết bằng tiếng Việt, chỉ giải thích *vì sao*, không mô tả lại code.

## Tái sử dụng code

- Trước khi viết mới: tìm trong `components/ui`, `lib`, và `features` có thứ tương tự chưa.
- Logic dùng từ hai feature trở lên thì chuyển vào `lib` hoặc `components/ui`.
- Schema Zod dùng chung cho form (client) và Server Action (server); không định nghĩa hai lần.

## Mẫu bắt buộc cho Server Action

```ts
"use server";
export async function createPost(input: unknown) {
  const user = await requireRole(["admin", "editor"]); // 1. kiểm tra quyền ở server
  const data = createPostSchema.parse(input);          // 2. validate Zod
  return postsQueries.insert(data, user.id);           // 3. ghi qua Drizzle
}
```

Thiếu bước 1 hoặc 2 là lỗi, không được merge.

## Xử lý lỗi

- Không nuốt lỗi bằng `catch {}` rỗng; trả lỗi có cấu trúc cho form và ghi log phía server.
- Không trả stack trace hay thông điệp lỗi nội bộ ra client.

## Kiểm tra trước khi commit

- `pnpm lint` và `pnpm typecheck` phải đạt.
- Commit theo Conventional Commits; một commit làm một việc.
- Lint/format đã chốt: ESLint + Prettier (cấm thêm Biome).
- Test đã chốt (D-22): Vitest cho unit (schema Zod, kiểm quyền, hàm tiện ích), Playwright cho luồng quan trọng (gửi form, đăng nhập, editor bị chặn quyền, đăng bài).
- Mọi logic kiểm quyền và schema Zod mới phải có test Vitest đi kèm.
- Lệnh: `pnpm test` (Vitest, `tests/unit/*.test.ts`) và `pnpm test:e2e` (Playwright, `tests/e2e/*.spec.ts`). Hook Git (Husky) chạy lint-staged và `pnpm typecheck` trước commit, commitlint kiểm tra thông điệp commit.
- ESLint chặn thêm: `style={{}}`, class xám/blur/bóng mờ, giá trị tùy ý kiểu `bg-[#...]` trong `src/` (xem [DESIGN_PRINCIPLES.md](DESIGN_PRINCIPLES.md)).
