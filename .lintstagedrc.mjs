// Chỉ xử lý file code/cấu hình; không đụng file .md (xem .prettierignore)
const config = {
  "*.{ts,tsx,js,mjs,mts}": [
    "eslint --fix --max-warnings=0",
    "prettier --write",
  ],
  "*.{json,css,yml,yaml}": ["prettier --write"],
};

export default config;
