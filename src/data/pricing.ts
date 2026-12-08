/**
 * Dữ liệu bảng giá — xem docs/PRICING.md để biết vì sao chia như vậy.
 * TODO (N-02): giá gói Phòng mạch chưa có, giá gói Phòng khám là số giả định.
 * Có giá thật thì sửa ở đây rồi đặt PRICING_IS_PLACEHOLDER = false.
 */

/** Còn là giá mẫu — bật nhãn cam trên trang */
export const PRICING_IS_PLACEHOLDER = true;

export interface Plan {
  slug: string;
  name: string;
  /** Mô tả đối tượng phù hợp. Không phải giới hạn ép được (phần mềm chưa khoá số người dùng) */
  who: string;
  price: string;
  priceNote: string;
  /** true khi price là số tiền — chỉ dùng để chọn cỡ chữ và màu */
  hasAmount: boolean;
  deploy: string;
  includes: string[];
  ctaLabel: string;
  featured: boolean;
}

export const plans: Plan[] = [
  {
    slug: "phong-mach",
    name: "Phòng mạch",
    who: "Một cơ sở, phù hợp phòng khám 1–5 người dùng",
    price: "Liên hệ báo giá",
    priceNote: "mua bản quyền sử dụng, trả một lần",
    hasAmount: false,
    deploy: "Cài tại phòng khám",
    includes: ["NEXA Core", "Kho thuốc và Vật tư"],
    ctaLabel: "Nhận báo giá",
    featured: false,
  },
  {
    slug: "phong-kham",
    name: "Phòng khám",
    who: "Một cơ sở nhiều phòng, có cận lâm sàng",
    price: "25.000.000 đ",
    priceNote: "mua bản quyền sử dụng, trả một lần",
    hasAmount: true,
    deploy: "Cài tại phòng khám, VPS hoặc NAS",
    includes: [
      "NEXA Core",
      "Kho thuốc và Vật tư",
      "Cận lâm sàng",
      "Sổ quỹ, Thu chi và Ví tạm ứng",
      "Nhà cung cấp và Công nợ",
      "Lịch làm việc nhân viên",
      "Trung tâm báo cáo",
    ],
    ctaLabel: "Nhận báo giá",
    featured: true,
  },
  {
    slug: "chuoi",
    name: "Chuỗi phòng khám",
    who: "Nhiều chi nhánh, dùng chung hồ sơ bệnh nhân",
    price: "Liên hệ",
    priceNote: "báo giá theo số chi nhánh",
    hasAmount: false,
    deploy: "Bắt buộc hạ tầng tập trung",
    includes: ["Toàn bộ gói Phòng khám", "Nhiều chi nhánh", "Hình ảnh và Tài liệu bệnh nhân"],
    ctaLabel: "Nhắn Zalo tư vấn",
    featured: false,
  },
];

/** Những gì đã nằm trong giá gói, hiện ở thẻ cạnh tiêu đề trang */
export const priceIncludes: string[] = [
  "Cài đặt và cấu hình máy chủ",
  "Hướng dẫn sử dụng cho nhân viên",
  "Hỗ trợ và cập nhật 12 tháng đầu",
  "Dữ liệu dùng thử được giữ lại",
];

/** Phần nền tảng, không tách bán và không tắt được */
export const coreFeatures: string[] = [
  "Đặt lịch và Tiếp nhận",
  "Khám bệnh và Bệnh án điện tử",
  "Hồ sơ bệnh nhân và lịch sử khám",
  "Thu ngân và Chốt ca",
  "Danh mục dịch vụ và Bảng giá",
  "Phân quyền và Nhật ký kiểm toán",
  "Mẫu in, Sao lưu, Cập nhật phiên bản",
  "Tổng quan và Báo cáo ngày",
];

export type Availability = "included" | "addon" | "none";

export interface CompareRow {
  label: string;
  /** Dòng NEXA Core được tô nền nhạt cho nổi */
  isCore?: boolean;
  /** Theo đúng thứ tự của mảng plans */
  values: Availability[];
}

export const compareRows: CompareRow[] = [
  {
    label: "NEXA Core — nền tảng bắt buộc",
    isCore: true,
    values: ["included", "included", "included"],
  },
  { label: "Kho thuốc và Vật tư", values: ["included", "included", "included"] },
  { label: "Cận lâm sàng", values: ["addon", "included", "included"] },
  { label: "Sổ quỹ, Thu chi và Ví tạm ứng", values: ["addon", "included", "included"] },
  { label: "Nhà cung cấp và Công nợ", values: ["addon", "included", "included"] },
  { label: "Lịch làm việc nhân viên", values: ["addon", "included", "included"] },
  { label: "Trung tâm báo cáo", values: ["addon", "included", "included"] },
  { label: "Hình ảnh và Tài liệu bệnh nhân", values: ["addon", "addon", "included"] },
  { label: "Nhiều chi nhánh", values: ["none", "none", "included"] },
];

export interface AddOn {
  name: string;
  note: string;
}

export const addOns: AddOn[] = [
  { name: "Hẹn tái khám", note: "Danh sách bệnh nhân cần gọi lại theo hẹn." },
  {
    name: "Thẻ BHYT",
    note: "Lưu và in số thẻ trên phiếu. Không tính chi trả bảo hiểm y tế.",
  },
  { name: "Đơn thuốc liên thông", note: "Gửi đơn lên hệ thống đơn thuốc quốc gia." },
  {
    name: "Gửi mẫu đối tác xét nghiệm",
    note: "Chuyển mẫu sang đơn vị xét nghiệm bên ngoài.",
  },
  {
    name: "Chuyển dữ liệu từ phần mềm cũ",
    note: "Báo giá riêng theo khối lượng dữ liệu.",
  },
  {
    name: "Hỗ trợ và cập nhật từ năm thứ hai",
    note: "Không bắt buộc. Không đóng thì phần mềm vẫn chạy, chỉ không nhận bản cập nhật mới.",
  },
];

export interface DeployOption {
  name: string;
  body: string;
  ready: boolean;
}

export const deployOptions: DeployOption[] = [
  {
    name: "Cài tại phòng khám",
    body: "Dữ liệu nằm trên máy tính, NAS hoặc máy chủ đặt tại phòng khám. Mất Internet vẫn dùng được trong mạng nội bộ.",
    ready: true,
  },
  {
    name: "Máy chủ riêng (VPS)",
    body: "Dữ liệu nằm trên VPS do phòng khám hoặc NEXA Solution thuê. Truy cập qua tên miền, có HTTPS.",
    ready: true,
  },
  {
    name: "SaaS",
    body: "Hạ tầng dùng chung, mỗi phòng khám một tên miền phụ riêng.",
    ready: false,
  },
];

export interface PriceFaq {
  q: string;
  a: string;
}

export const priceFaqs: PriceFaq[] = [
  {
    q: "Mua bản quyền sử dụng rồi có phải trả thêm hằng năm không?",
    a: "Không bắt buộc. Giá gói đã gồm cài đặt, hướng dẫn nhân viên, hỗ trợ và cập nhật trong 12 tháng đầu. Từ năm thứ hai, phí hỗ trợ và cập nhật là tuỳ chọn; không đóng thì phần mềm vẫn chạy, chỉ không nhận bản cập nhật mới.",
  },
  {
    q: "Phí cài đặt VPS hoặc NAS tính riêng không?",
    a: "Không. Với gói Phòng khám và Chuỗi, phí cài đặt và cấu hình máy chủ đã nằm trong giá gói. Tiền thuê VPS hằng tháng do phòng khám trả cho nhà cung cấp.",
  },
  {
    q: "Vì sao gói Chuỗi bắt buộc hạ tầng tập trung?",
    a: "Nhiều chi nhánh của một công ty dùng chung một hồ sơ bệnh nhân và một mã bệnh nhân duy nhất, nên phải dùng chung một cơ sở dữ liệu. Nếu mỗi chi nhánh đặt một máy chủ riêng tại chỗ thì không gộp chung được.",
  },
  {
    q: "Đang dùng gói thấp, sau này nâng gói được không?",
    a: "Được. Các nhóm chức năng bật thêm trên cùng một hệ thống, dữ liệu cũ giữ nguyên. Phần chênh lệch tính theo giá gói tại thời điểm nâng.",
  },
];
