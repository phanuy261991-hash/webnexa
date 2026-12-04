// Chỉ xử lý file nguồn; không đụng file .md tài liệu (xem .prettierignore)
const config = {
  "*.{astro,ts,js,mjs}": ["eslint --fix --max-warnings=0", "prettier --write"],
  "*.{json,css,yml,yaml}": ["prettier --write"],
};

export default config;
