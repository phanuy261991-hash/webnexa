import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import vi from "../../messages/vi.json";

// Gom tất cả key dạng "a.b.c" để so sánh hai file ngôn ngữ
function flattenKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "object" && value !== null
      ? flattenKeys(value as Record<string, unknown>, path)
      : [path];
  });
}

describe("messages i18n", () => {
  it("vi.json và en.json có cùng tập key", () => {
    expect(flattenKeys(vi).sort()).toEqual(flattenKeys(en).sort());
  });

  it("không có chuỗi rỗng", () => {
    const empty = [vi, en].flatMap((m) =>
      flattenKeys(m).filter((k) => {
        const value = k
          .split(".")
          .reduce<unknown>((o, p) => (o as Record<string, unknown>)[p], m);
        return value === "";
      }),
    );
    expect(empty).toEqual([]);
  });
});
