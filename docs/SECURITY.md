# Security: bảo mật file env và secret

Quyết định gốc: D-35 trong [DECISIONS.md](DECISIONS.md).

## Lưu ý quan trọng nhất

**Giấu file env thật kín trong cây thư mục source không phải là bảo mật.** Đặt tên lạ hay chôn sâu trong thư mục chỉ che mắt người xem lướt, không chặn được ai có quyền truy cập repo hoặc máy chủ. Cách đúng là **secret không nằm trong source và không nằm trong git**; chỉ có tên biến (không có giá trị) được commit.

## 1. File và dữ liệu nhạy cảm

Không bao giờ commit (đã có trong `.gitignore` và `.dockerignore`):

- `.env`, `.env.*` (chỉ `.env.example` được commit, và chỉ chứa **tên biến**, không có giá trị thật)
- Khóa và chứng chỉ: `*.pem`, `*.key`, `*.p12`, `*.pfx`, `id_rsa*`, `id_ed25519*`
- Bản sao lưu database: `*.dump`, thư mục `/backups/`
- `docker-compose.override.yml` (có thể chứa cấu hình riêng của máy)

Dữ liệu khách (bảng `leads`) cũng là dữ liệu nhạy cảm: không đưa vào log, tài liệu, test hay bản sao lưu để trong repo.

## 2. Quy tắc trong code

- Secret chỉ đọc qua **`src/lib/env.server.ts`**: có `import "server-only"` (import từ Client Component sẽ lỗi build) và kiểm tra bằng Zod, chỉ giữ biến đã khai báo.
- `src/lib/env.ts` chỉ chứa biến **công khai** `NEXT_PUBLIC_*` (ví dụ domain). Không đặt secret vào đây và không dùng tiền tố `NEXT_PUBLIC_` cho secret.
- Không `console.log` env; không trả secret hoặc thông báo lỗi nội bộ ra response.
- Không đặt file nào có secret trong `public/` (mọi thứ trong đó đều truy cập được từ internet).
- Không ghi secret vào tài liệu (`docs/`), CHANGELOG, PRD, issue, comment hay tin nhắn commit.
- Khi một feature cần secret mới: thêm vào schema ở `env.server.ts`, thêm **tên biến** vào `.env.example`, và nếu bắt buộc thì chuyển từ `optional` sang bắt buộc để ứng dụng báo lỗi ngay khi thiếu.

## 3. Quy tắc cho từng môi trường

- Mỗi môi trường (máy dev, production) dùng **secret riêng**. Không dùng lại giá trị giữa các môi trường.
- `AUTH_SECRET`: tạo ngẫu nhiên, tối thiểu 32 ký tự, ví dụ `openssl rand -base64 32`.
- Database: ứng dụng dùng tài khoản DB riêng với quyền tối thiểu, không dùng tài khoản quản trị. Mật khẩu mạnh, ngẫu nhiên.
- Khi nghi ngờ lộ: **đổi secret ngay**, rồi mới xử lý lịch sử git. Secret đã từng commit coi như đã lộ, kể cả khi đã xóa khỏi bản mới.

## 4. Production trên VPS

- File env đặt **ngoài thư mục source** (ví dụ thư mục cấu hình riêng của hệ thống) hoặc trong kho secret của bảng điều khiển triển khai nếu dùng. Chỉ tài khoản chạy ứng dụng đọc được (quyền `600`).
- Truyền biến vào container **lúc chạy**, không đưa secret vào `ARG`/`ENV` khi build image; `.dockerignore` đã loại `.env*`.
- Không chạy ứng dụng bằng tài khoản root. SSH bằng key, tắt đăng nhập mật khẩu; tường lửa chỉ mở cổng cần thiết (80, 443, SSH).
- Postgres không mở cổng ra internet; chỉ mạng nội bộ Docker hoặc `127.0.0.1` (bản dev đã bind `127.0.0.1`).
- Sao lưu database được mã hóa hoặc lưu nơi hạn chế quyền; không để trong thư mục web.
- Chi tiết triển khai chốt ở giai đoạn 7 (Q-17 đến Q-19, Q-23).

## 5. GitHub

- Repo **private**. Bật secret scanning và push protection nếu gói tài khoản có hỗ trợ.
- Bật xác thực hai lớp cho mọi tài khoản có quyền ghi; cấp quyền tối thiểu.
- CI dùng GitHub Actions Secrets, không ghi token vào file cấu hình.
- Bảo vệ nhánh `main` (D-27).

## 6. Công cụ chặn lộ secret (đề xuất, chưa cài, Q-23)

Quét secret trước mỗi commit bằng công cụ như `secretlint` (cài qua pnpm, chạy trong lint-staged) hoặc `gitleaks`. Cần người dùng duyệt trước khi thêm.

## 7. Checklist khi thêm biến môi trường hoặc tích hợp dịch vụ

- [ ] Biến là secret? Nếu có: chỉ đọc qua `env.server.ts`, không `NEXT_PUBLIC_`.
- [ ] Đã thêm **tên** biến vào `.env.example` (không có giá trị thật).
- [ ] Đã khai báo và kiểm tra bằng Zod.
- [ ] Production có giá trị riêng, quyền truy cập file đúng.
- [ ] Không có secret trong log, response, tài liệu hay commit.
