---
title: "Chuyển dữ liệu từ Excel sang phần mềm quản lý phòng khám"
description: "Hướng dẫn từng bước chuẩn bị file Excel cũ trước khi đưa vào phần mềm: dọn trùng lặp, thống nhất định dạng và quyết định dữ liệu nào cần chuyển."
pubDate: 2026-11-12
category: "Hướng dẫn"
keyword: "chuyển dữ liệu Excel phòng khám"
tags: ["chuyển dữ liệu", "Excel", "triển khai"]
---

Gần như mọi phòng khám chúng tôi làm việc cùng đều có một thư mục Excel: danh sách bệnh nhân, sổ thu chi, bảng giá dịch vụ, có nơi còn cả kho thuốc.

Khi chuyển sang phần mềm, câu hỏi đầu tiên luôn là: **dữ liệu cũ có mang theo được không**. Câu trả lời là có, nhưng cần chuẩn bị.

## Quyết định dữ liệu nào cần chuyển

Không phải thứ gì cũng đáng chuyển. Theo kinh nghiệm, nên chuyển:

- **Danh sách bệnh nhân** — cần nhất, vì nhập lại tay rất lâu
- **Bảng giá dịch vụ** — ít dòng nhưng dùng hằng ngày
- **Danh mục thuốc và tồn kho hiện tại** — nếu phòng khám có kho

Còn những thứ này thường không đáng công:

- Sổ thu chi của nhiều năm trước
- Lịch sử khám quá cũ mà bệnh nhân không còn quay lại

## Ba việc cần làm với file Excel

### 1. Dọn trùng lặp

Một bệnh nhân thường bị ghi nhiều lần với cách viết tên khác nhau: "Nguyễn Văn A", "nguyen van a", "NGUYỄN VĂN A". Dùng chức năng lọc trùng của Excel theo số điện thoại trước, rồi rà bằng mắt.

### 2. Thống nhất định dạng

Hay gặp nhất là ngày sinh. Trong cùng một cột có thể có "01/02/1980", "1/2/1980" và "1980". Chọn một định dạng và sửa hết về một kiểu.

Số điện thoại cũng vậy: bỏ khoảng trắng, dấu chấm, và đầu số +84 nếu có.

### 3. Mỗi dòng một bệnh nhân, mỗi cột một thông tin

Tránh ô gộp, tránh ghi chú nằm lẫn trong ô dữ liệu. Phần mềm đọc file theo dòng và cột, ô gộp sẽ làm lệch toàn bộ.

## Việc nên để cho bên triển khai làm

Phần đối chiếu sau khi nhập nên làm cùng nhau: lấy ngẫu nhiên khoảng 20 hồ sơ, so file gốc với dữ liệu trong phần mềm. Nếu khớp thì phần còn lại gần như chắc chắn cũng khớp.

Đừng bỏ qua bước này. Phát hiện sai lệch trong tuần đầu dễ sửa hơn nhiều so với ba tháng sau.

## Giữ bản gốc

Sau khi chuyển xong, vẫn giữ file Excel cũ ở một nơi riêng, ít nhất sáu tháng. Không phải vì phần mềm không đáng tin, mà vì đôi khi cần tra lại một thông tin không nằm trong phạm vi chuyển.

Nếu phòng khám đang cân nhắc chuyển đổi, anh chị có thể [đăng ký dùng thử 15 ngày](/#dungthu) — dữ liệu nhập trong thời gian thử được giữ lại khi quyết định mua.
