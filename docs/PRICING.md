# Cách chia gói NEXA Med

Nguồn sự thật cho trang `/bang-gia` và cho `src/data/pricing.ts`. Sửa ở đây trước, rồi mới sửa code.

Cập nhật 2026-12-07. Người dùng đã duyệt cách chia này (mockup bảng giá).

## 1. Nguyên tắc chia

Ranh giới lấy từ chính phần mềm, không tự nghĩ ra:

- **NEXA Core** là phần **không có công tắc tắt** trong NEXAMed. Phòng khám nào mở cửa cũng phải dùng. Không tách bán.
- **Nhóm mở rộng** là phần có **công tắc riêng** (`pharmacyStockTrackingEnabled`, `followUpEnabled`, `insuranceEnabled`, `patientDocumentsEnabled`, `labPartnerEnabled`…) hoặc **nhóm quyền riêng** có thể ẩn hẳn khỏi menu. Tắt đi phần mềm vẫn chạy đủ một lượt khám.

Chỉ liệt kê chức năng chính. Các chức năng phụ trợ bắt buộc phải có thì chức năng chính mới chạy được (ví dụ danh mục thuốc nằm dưới Kho thuốc) không liệt kê riêng.

## 2. NEXA Core

Tám mục, gói nào cũng có:

| # | Nhóm | Gồm những gì |
|---|---|---|
| 1 | Đặt lịch và Tiếp nhận | Lịch hẹn, tiếp nhận, hàng đợi bệnh nhân trong ngày |
| 2 | Khám bệnh và Bệnh án điện tử | Chẩn đoán ICD-10, kê đơn, in đơn và bệnh án mẫu MS 15/BV-01 |
| 3 | Hồ sơ bệnh nhân | Một mã bệnh nhân duy nhất, lịch sử khám các lần trước |
| 4 | Thu ngân và Chốt ca | Phiếu thu, hoàn tiền, tổng kết tiền cuối ca |
| 5 | Danh mục dịch vụ và Bảng giá | Giá theo thời gian hiệu lực, bảng giá khuyến mại |
| 6 | Phân quyền và Nhật ký kiểm toán | Vai trò theo vị trí làm việc, nhật ký chỉ thêm không xoá |
| 7 | Mẫu in, Sao lưu, Cập nhật phiên bản | Vận hành hệ thống |
| 8 | Tổng quan và Báo cáo ngày | Màn hình đầu theo vai trò, số liệu trong ngày |

Mục 6 không tách bán vì là căn cứ tuân thủ Thông tư 13/2025/TT-BYT.

## 3. Ba gói

| | Phòng mạch | Phòng khám | Chuỗi phòng khám |
|---|---|---|---|
| Đối tượng | Một cơ sở, phù hợp 1–5 người dùng | Một cơ sở nhiều phòng, có cận lâm sàng | Nhiều chi nhánh, dùng chung hồ sơ bệnh nhân |
| Giá | **chưa có** | **25.000.000 đ** (số mẫu) | Liên hệ, báo giá theo số chi nhánh |
| Hình thức | Mua bản quyền sử dụng, trả một lần | Mua bản quyền sử dụng, trả một lần | Báo giá riêng |
| Cách cài | Cài tại phòng khám (bắt buộc) | Cài tại phòng khám, VPS hoặc NAS | Bắt buộc hạ tầng tập trung |
| Nhãn | | Phổ biến nhất | |

Phí cài đặt và cấu hình máy chủ nằm trong giá gói. Tiền thuê VPS hằng tháng do phòng khám trả cho nhà cung cấp.

## 4. Nhóm nào nằm trong gói nào

`có` = có sẵn trong gói · `thêm` = bật thêm được, tính phí riêng · `–` = không áp dụng

| Nhóm chức năng | Phòng mạch | Phòng khám | Chuỗi |
|---|---|---|---|
| NEXA Core | có | có | có |
| Kho thuốc và Vật tư | có | có | có |
| Cận lâm sàng | thêm | có | có |
| Sổ quỹ, Thu chi và Ví tạm ứng | thêm | có | có |
| Nhà cung cấp và Công nợ | thêm | có | có |
| Lịch làm việc nhân viên | thêm | có | có |
| Trung tâm báo cáo | thêm | có | có |
| Hình ảnh và Tài liệu bệnh nhân | thêm | thêm | có |
| Nhiều chi nhánh | – | – | có |

Nội dung từng nhóm mở rộng:

- **Kho thuốc và Vật tư** — phát thuốc, tồn theo lô và hạn dùng, kiểm kê, điều chuyển kho
- **Cận lâm sàng** — xét nghiệm, chẩn đoán hình ảnh và thăm dò chức năng. Không gồm nối máy xét nghiệm (LIS) hay PACS
- **Sổ quỹ, Thu chi và Ví tạm ứng** — thu chi tiền mặt ngoài tiền khám, ví nộp trước của bệnh nhân
- **Nhà cung cấp và Công nợ** — công nợ phòng khám với nhà cung cấp, trả hàng, đối chiếu theo kỳ
- **Lịch làm việc nhân viên** — đăng ký ca theo tháng, đơn xin nghỉ có duyệt, đổi ca
- **Trung tâm báo cáo** — doanh thu theo kỳ, theo bác sĩ, vận hành, lãi lỗ, lãi gộp thuốc và vật tư
- **Hình ảnh và Tài liệu bệnh nhân** — phim chụp, ảnh lâm sàng, giấy tờ, kèm chế độ DICOM
- **Nhiều chi nhánh** — báo cáo toàn hệ thống, điều chuyển kho giữa các chi nhánh

## 5. Thêm theo yêu cầu

Bật thêm cho bất kỳ gói nào:

| Mục | Ghi chú |
|---|---|
| Hẹn tái khám | Danh sách bệnh nhân cần gọi lại theo hẹn |
| Thẻ BHYT | Lưu và in số thẻ trên phiếu. **Không tính chi trả BHYT** |
| Đơn thuốc liên thông | Gửi đơn lên hệ thống đơn thuốc quốc gia |
| Gửi mẫu đối tác xét nghiệm | Chuyển mẫu sang đơn vị xét nghiệm bên ngoài |
| Chuyển dữ liệu từ phần mềm cũ | Báo giá riêng theo khối lượng |
| Hỗ trợ và cập nhật từ năm thứ hai | Không bắt buộc. Không đóng thì phần mềm vẫn chạy, chỉ không nhận bản cập nhật mới |

## 6. Cách cài đặt

| Cách | Mô tả | Trạng thái |
|---|---|---|
| Cài tại phòng khám | Dữ liệu trên máy tính, NAS hoặc máy chủ đặt tại phòng khám. Mất Internet vẫn dùng được trong mạng nội bộ | Có sẵn |
| Máy chủ riêng (VPS) | Dữ liệu trên VPS do phòng khám hoặc NEXA Solution thuê. Truy cập qua tên miền, có HTTPS | Có sẵn |
| SaaS | Hạ tầng dùng chung, mỗi phòng khám một tên miền phụ riêng | Sắp có |

**Vì sao gói Chuỗi bắt buộc hạ tầng tập trung:** các chi nhánh của một công ty dùng chung một hồ sơ bệnh nhân và một mã bệnh nhân duy nhất, nên phải dùng chung một cơ sở dữ liệu. Mỗi chi nhánh đặt máy chủ riêng tại chỗ thì về mặt vật lý không gộp được. Nguồn: `C:\Projects\NEXAMed\docs\Deploy.md`, Phần 0.1.

Hạ tầng tập trung không nhất thiết là VPS thuê ngoài. Một máy chủ hoặc NAS đặt tại cơ sở chính, các chi nhánh truy cập qua Internet, cũng thoả.

## 7. Còn thiếu, cần người dùng điền

| Mục | Trạng thái |
|---|---|
| Giá gói Phòng mạch | **chưa có** — trang đang hiện "Liên hệ báo giá" |
| Giá gói Phòng khám | 25.000.000 đ là **số giả định**, chưa phải giá chính thức |
| Giá gói Chuỗi | Người dùng chọn để dạng liên hệ, không ghi giá |
| Giá các mục "Thêm theo yêu cầu" | **chưa có** — trang không ghi số |

Khi có giá thật: sửa `src/data/pricing.ts`, đặt `isPlaceholder: false`, bỏ nhãn cam, và sửa mục 9 của `public/nexamed-full.txt` cho khớp.

## 8. Hai chỗ chưa chắc

- **Gói Chuỗi có bán được chưa.** `C:\Projects\NEXAMed\CLAUDE.md` và `docs/TASK.md` ghi "Chưa bật chi nhánh thứ 2 ở khách thật cho tới khi dựng lại gói on-prem và chủ dự án duyệt". Vì vậy gói Chuỗi để dạng liên hệ, không nhận đăng ký trực tiếp.
- **Giới hạn số người dùng.** Phần mềm hiện **không** khoá theo số tài khoản (đã tìm trong `apps/api` và `packages/shared`, không có cơ chế nào). Nên "1–5 người dùng" chỉ là mô tả đối tượng phù hợp, không phải giới hạn ép được. Người dùng cho biết tương lai sẽ thêm giới hạn thật; khi đó sửa câu chữ trên trang cho đúng.

## 9. Chỗ ranh giới do kinh doanh, không do kỹ thuật

Ghi lại để sau này không nhầm là ràng buộc của phần mềm:

- **"Hình ảnh và Tài liệu bệnh nhân" chỉ có sẵn ở gói Chuỗi.** Không có lý do kỹ thuật, chuyển sang gói Phòng khám lúc nào cũng được.
- **Gói Phòng mạch bắt buộc cài tại phòng khám.** Phần mềm chạy được trên VPS ở mọi gói; đây là ràng buộc bán hàng.
- **Gói Phòng khám gom hết sáu nhóm mở rộng.** Có thể tách bớt vài nhóm thành hàng bán thêm để giá gói mềm hơn.
