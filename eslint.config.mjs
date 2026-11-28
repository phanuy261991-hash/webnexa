import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Quy tắc bắt buộc trong CLAUDE.md: cấm any, cấm @ts-ignore
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-ignore": true,
          // Ngoại lệ phải có mô tả lý do
          "ts-expect-error": "allow-with-description",
          minimumDescriptionLength: 10,
        },
      ],
      // Không để console.log; chỉ cho phép warn/error
      "no-console": ["error", { allow: ["warn", "error"] }],
    },
  },
  {
    // Quy tắc thiết kế (docs/DESIGN_PRINCIPLES.md): style chỉ đi qua token, không viết rời rạc.
    // Chỉ áp dụng cho code giao diện trong src/ (file cấu hình này chứa chính các từ khóa bị cấm).
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "react/forbid-dom-props": [
        "error",
        {
          forbid: [
            {
              propName: "style",
              message:
                "Cấm style inline. Dùng class theo token hoặc thêm token trong src/styles.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Literal[value=/\\b[a-z-]+-(?:gray|slate|zinc|neutral|stone)(?:-\\d+)?\\b/]",
          message: "Cấm màu xám. Dùng token màu trong src/styles/tokens.css.",
        },
        {
          selector:
            "Literal[value=/\\b(?:backdrop-)?blur(?:-|\\b)|\\bdrop-shadow\\b/]",
          message: "Cấm blur và bóng đổ mờ.",
        },
        {
          selector:
            "Literal[value=/\\bshadow-(?:xs|sm|md|lg|xl|2xl|inner)\\b/]",
          message: "Cấm bóng đổ mờ. Chỉ dùng shadow-hard hoặc viền rõ nét.",
        },
        {
          selector: "Literal[value=/-\\[(?:#|\\d)/]",
          message:
            "Cấm giá trị tùy ý (bg-[#...], w-[37px]). Thêm token trong src/styles/tokens.css rồi dùng token.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
  ]),
]);
