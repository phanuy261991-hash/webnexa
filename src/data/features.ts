/**
 * Dữ liệu các trang tính năng. Nội dung chỉ lấy từ public/nexamed-full.txt
 * (phạm vi thật của phần mềm); không thêm tính năng chưa có.
 */

export interface FeatureStep {
  title: string;
  body: string;
}

export interface FeatureDetail {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  /** Mô tả ảnh chụp màn hình sẽ thay vào khung giữ chỗ */
  shot: string;
}

export interface FeatureFaq {
  q: string;
  a: string;
}

export interface Feature {
  slug: string;
  /** Tên ngắn dùng ở thẻ, breadcrumb, menu */
  name: string;
  /** Nhãn nhỏ trên thẻ ở trang tổng hợp */
  tag: string;
  /** Đường dẫn path của icon 24x24 */
  icon: string;
  /** Mô tả ngắn ở thẻ trang tổng hợp */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  heroShot: string;
  stepsEyebrow: string;
  stepsHeading: string;
  steps: FeatureStep[];
  details: FeatureDetail[];
  /** Điều chưa làm được, nói thẳng để người đọc không kỳ vọng sai */
  notice: string;
  faqHeading: string;
  faqs: FeatureFaq[];
}

export const features: Feature[] = [
  {
    slug: "dat-lich-tiep-nhan",
    name: "Đặt lịch và tiếp nhận",
    tag: "Bước 1",
    icon: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 3v4M16 3v4M3 10h18",
    summary:
      "Tìm hồ sơ cũ theo tên hoặc số điện thoại, hoặc tạo hồ sơ mới, chọn dịch vụ và phòng khám, in số thứ tự.",
    seoTitle: "Đặt lịch và tiếp nhận bệnh nhân",
    seoDescription:
      "Tiếp nhận bệnh nhân trên NEXA Med: tìm hồ sơ cũ theo tên hoặc số điện thoại, tạo hồ sơ mới, chọn dịch vụ và phòng khám, in số thứ tự.",
    h1: "Tiếp nhận bệnh nhân nhanh, tìm đúng hồ sơ cũ chỉ bằng tên hoặc số điện thoại",
    lead: "Bệnh nhân hẹn trước hoặc đến trực tiếp, lễ tân đều làm trên cùng một màn hình: tìm hồ sơ, chọn dịch vụ và phòng khám, in số thứ tự.",
    heroShot: "Ảnh chụp màn hình: Tiếp nhận và danh sách chờ trong ngày (bản demo 0.9.7)",
    stepsEyebrow: "Cách tiếp nhận vận hành",
    stepsHeading: "Từ lúc bệnh nhân đến đến lúc có số thứ tự",
    steps: [
      {
        title: "Hẹn trước hoặc đến trực tiếp",
        body: "Bệnh nhân hẹn trước hoặc đến thẳng phòng khám, đều vào cùng một luồng tiếp nhận.",
      },
      {
        title: "Tìm hoặc tạo hồ sơ",
        body: "Tìm hồ sơ cũ theo tên hoặc số điện thoại. Chưa có thì tạo hồ sơ mới.",
      },
      {
        title: "Chọn dịch vụ và phòng khám",
        body: "Chọn dịch vụ bệnh nhân cần và phòng khám sẽ khám.",
      },
      {
        title: "In số thứ tự",
        body: "In số thứ tự để bệnh nhân chờ đến lượt.",
      },
    ],
    details: [
      {
        eyebrow: "Hồ sơ bệnh nhân",
        title: "Tìm lại hồ sơ cũ trong vài giây, không tạo trùng",
        body: "Lễ tân tìm theo tên hoặc số điện thoại. Bệnh nhân đã có hồ sơ thì dùng lại, để tiền sử và các lần khám trước nằm cùng một chỗ.",
        points: [
          "Tìm hồ sơ cũ theo tên hoặc số điện thoại",
          "Tạo hồ sơ mới ngay khi bệnh nhân chưa có",
          "Lưu và hiển thị thông tin thẻ BHYT trên hồ sơ",
        ],
        shot: "Ảnh chụp màn hình: tìm kiếm và hồ sơ bệnh nhân",
      },
      {
        eyebrow: "Dịch vụ và phòng khám",
        title: "Chọn dịch vụ, phòng khám và in số thứ tự ngay tại quầy",
        body: "Bệnh nhân được xếp vào đúng phòng khám cần khám và nhận số thứ tự in ra, nên khu chờ không phải gọi tên từng người.",
        points: [
          "Chọn dịch vụ bệnh nhân cần",
          "Chọn phòng khám sẽ khám",
          "In số thứ tự cho bệnh nhân",
        ],
        shot: "Ảnh chụp màn hình: chọn dịch vụ, phòng khám và số thứ tự in ra",
      },
      {
        eyebrow: "Phân quyền",
        title: "Lễ tân chỉ thấy phần việc của lễ tân",
        body: "Phần mềm phân quyền theo vai trò: lễ tân, bác sĩ, điều dưỡng, thu ngân, kho, quản lý. Mỗi vai trò chỉ thấy đúng phần việc của mình.",
        points: [
          "Phân quyền theo từng vai trò",
          "Một công ty có thể có nhiều chi nhánh, dữ liệu tách bạch theo chi nhánh",
        ],
        shot: "Ảnh chụp màn hình: màn hình tiếp nhận của tài khoản lễ tân",
      },
    ],
    notice:
      "Phần mềm chỉ lưu và hiển thị thông tin thẻ BHYT trên hồ sơ bệnh nhân. Bản 0.9.x chưa tính phần BHYT chi trả.",
    faqHeading: "Câu hỏi về đặt lịch và tiếp nhận",
    faqs: [
      {
        q: "Tìm hồ sơ bệnh nhân cũ bằng cách nào?",
        a: "Lễ tân tìm theo tên hoặc số điện thoại. Không thấy thì tạo hồ sơ mới.",
      },
      {
        q: "Phần mềm có lưu thẻ BHYT không?",
        a: "Có, phần mềm lưu và hiển thị thông tin thẻ trên hồ sơ bệnh nhân. Phần mềm chưa tính phần BHYT chi trả.",
      },
      {
        q: "Có in được số thứ tự không?",
        a: "Có. Sau khi chọn dịch vụ và phòng khám, lễ tân in số thứ tự cho bệnh nhân.",
      },
      {
        q: "Dùng cho nhiều chi nhánh được không?",
        a: "Được. Một công ty có thể có nhiều chi nhánh, dữ liệu tách bạch theo chi nhánh và phân quyền theo vai trò từng người.",
      },
    ],
  },
  {
    slug: "kham-benh",
    name: "Khám bệnh và bệnh án điện tử",
    tag: "Bước 2",
    icon: "M8 3h8l3 3v15H5V3zM9 12h6M12 9v6",
    summary:
      "Bác sĩ thấy ngay hồ sơ và tiền sử, chọn mã bệnh theo ICD-10, chỉ định cận lâm sàng ngay trên màn hình khám. In bệnh án mẫu MS 15/BV-01.",
    seoTitle: "Khám bệnh và bệnh án điện tử",
    seoDescription:
      "Khám bệnh trên NEXA Med: thấy ngay hồ sơ và tiền sử, chọn mã bệnh ICD-10, chỉ định cận lâm sàng, in bệnh án điện tử mẫu MS 15/BV-01.",
    h1: "Bác sĩ thấy hồ sơ, tiền sử và ghi bệnh án điện tử ngay trên màn hình khám",
    lead: "Nhập kết quả khám, chọn mã bệnh theo danh mục ICD-10 của Bộ Y tế và chỉ định cận lâm sàng mà không phải chuyển sang màn hình khác.",
    heroShot: "Ảnh chụp màn hình: Khám bệnh, tài khoản bác sĩ (bản demo 0.9.7)",
    stepsEyebrow: "Cách một lượt khám diễn ra",
    stepsHeading: "Từ lúc mở hồ sơ đến lúc chỉ định cận lâm sàng",
    steps: [
      {
        title: "Xem hồ sơ và tiền sử",
        body: "Bác sĩ thấy ngay hồ sơ, tiền sử và các lần khám trước của bệnh nhân.",
      },
      {
        title: "Nhập kết quả khám",
        body: "Ghi nhận kết quả khám vào bệnh án điện tử.",
      },
      {
        title: "Chọn mã bệnh ICD-10",
        body: "Chọn mã bệnh theo danh mục ICD-10 của Bộ Y tế.",
      },
      {
        title: "Chỉ định cận lâm sàng",
        body: "Chỉ định xét nghiệm, chẩn đoán hình ảnh, thăm dò chức năng ngay trên màn hình khám.",
      },
    ],
    details: [
      {
        eyebrow: "Hồ sơ và tiền sử",
        title: "Mọi lần khám trước nằm cùng một chỗ",
        body: "Bác sĩ không phải lục sổ hay hỏi lại từ đầu. Hồ sơ, tiền sử và các lần khám trước hiện sẵn khi mở bệnh nhân.",
        points: [
          "Hồ sơ và tiền sử hiện ngay khi mở bệnh nhân",
          "Xem lại các lần khám trước",
          "Chọn mã bệnh theo danh mục ICD-10 của Bộ Y tế",
        ],
        shot: "Ảnh chụp màn hình: hồ sơ, tiền sử và chọn mã ICD-10",
      },
      {
        eyebrow: "Cận lâm sàng",
        title: "Chỉ định xét nghiệm và nhận kết quả cùng bệnh án",
        body: "Chỉ định ngay trên màn hình khám. Kết quả và file đính kèm nằm chung ở tab Hình ảnh và Tài liệu của bệnh nhân.",
        points: [
          "Xét nghiệm, chẩn đoán hình ảnh, thăm dò chức năng",
          "Kết quả và file đính kèm nằm ở tab Hình ảnh và Tài liệu",
          "Có tuỳ chọn xem DICOM",
        ],
        shot: "Ảnh chụp màn hình: danh sách chỉ định và tab Hình ảnh và Tài liệu",
      },
      {
        eyebrow: "Bệnh án điện tử",
        title: "In đúng mẫu, sửa có dấu vết",
        body: "Bệnh án điện tử in theo mẫu MS 15/BV-01, căn cứ Thông tư 13/2025/TT-BYT. Dữ liệu lâm sàng đã ký thì không ghi đè hay xoá cứng.",
        points: [
          "In bệnh án mẫu MS 15/BV-01",
          "Đã ký thì không ghi đè, sửa là tạo bản đính chính có lý do và người sửa",
          "Nhật ký kiểm toán: mọi thay đổi đều biết ai làm và làm lúc nào",
        ],
        shot: "Ảnh chụp màn hình: bệnh án điện tử in theo mẫu MS 15/BV-01",
      },
    ],
    notice:
      "Phần mềm chưa có chữ ký số, hiện dùng chữ ký logic: ghi nhận người ký và thời điểm ký. Chưa tích hợp máy xét nghiệm (LIS) và hệ thống lưu trữ hình ảnh y tế (PACS). Liên thông đơn thuốc quốc gia đã phát triển nhưng chưa kiểm thử với cổng thật.",
    faqHeading: "Câu hỏi về khám bệnh và bệnh án điện tử",
    faqs: [
      {
        q: "Bệnh án điện tử in theo mẫu nào?",
        a: "Theo mẫu MS 15/BV-01. Căn cứ pháp lý đang áp dụng là Thông tư 13/2025/TT-BYT.",
      },
      {
        q: "Bệnh án đã ký có sửa được không?",
        a: "Dữ liệu lâm sàng đã ký không bị ghi đè hay xoá cứng. Sửa là tạo bản đính chính có ghi lý do và người sửa, mọi thay đổi đều có dấu vết trong nhật ký kiểm toán.",
      },
      {
        q: "Phần mềm có chữ ký số không?",
        a: "Chưa. Hiện dùng chữ ký logic: phần mềm ghi nhận người ký và thời điểm ký.",
      },
      {
        q: "Kết quả cận lâm sàng xem ở đâu?",
        a: "Kết quả và file đính kèm nằm chung ở tab Hình ảnh và Tài liệu của bệnh nhân, có tuỳ chọn xem DICOM. Phần mềm chưa tích hợp máy xét nghiệm (LIS) và PACS.",
      },
    ],
  },
  {
    slug: "kho-thuoc",
    name: "Kho thuốc và vật tư",
    tag: "Vận hành",
    icon: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
    summary:
      "Nhập, xuất, kiểm kê, điều chuyển. Xuất theo hạn dùng, cảnh báo lô sắp hết hạn, theo dõi công nợ nhà cung cấp.",
    seoTitle: "Kho thuốc và vật tư",
    seoDescription:
      "Kho thuốc và vật tư trên NEXA Med: nhập, xuất, kiểm kê, điều chuyển, xuất theo hạn dùng (FEFO), cảnh báo lô sắp hết hạn, công nợ nhà cung cấp.",
    h1: "Biết kho còn gì và lô nào sắp hết hạn, ngay trên màn hình đang làm việc",
    lead: "Nhập, xuất, kiểm kê, điều chuyển và đặt hàng nhà cung cấp trong cùng phần mềm với hồ sơ khám. Thuốc được xuất theo nguyên tắc hết hạn trước xuất trước.",
    heroShot:
      "Ảnh chụp màn hình: danh sách lô thuốc, hạn dùng và cảnh báo lô sắp hết hạn (bản demo 0.9.7)",
    stepsEyebrow: "Cách kho vận hành",
    stepsHeading: "Từ lúc thuốc về kho đến lúc trả tiền nhà cung cấp",
    steps: [
      {
        title: "Nhập kho",
        body: "Ghi nhận thuốc và vật tư nhập vào, quản lý theo lô và hạn dùng.",
      },
      {
        title: "Xuất theo hạn dùng",
        body: "Hết hạn trước xuất trước. Lô sắp hết hạn được cảnh báo.",
      },
      {
        title: "Kiểm kê và điều chuyển",
        body: "Kiểm kê, điều chuyển và yêu cầu cấp hàng khi cần bổ sung.",
      },
      {
        title: "Đặt hàng và công nợ",
        body: "Đơn đặt hàng nhà cung cấp, theo dõi tiền còn nợ theo từng đơn nhập.",
      },
    ],
    details: [
      {
        eyebrow: "Hạn dùng",
        title: "Xuất đúng lô, không để thuốc hết hạn nằm trong kho",
        body: "Thuốc được xuất theo nguyên tắc FEFO: lô có hạn dùng gần nhất đi trước. Phần mềm cảnh báo các lô sắp hết hạn để phòng khám xử lý kịp.",
        points: [
          "Quản lý kho theo lô và hạn dùng",
          "Xuất thuốc theo nguyên tắc FEFO",
          "Cảnh báo lô sắp hết hạn",
        ],
        shot: "Ảnh chụp màn hình: cảnh báo lô sắp hết hạn",
      },
      {
        eyebrow: "Nghiệp vụ kho",
        title: "Đủ nghiệp vụ kho, nằm cùng nơi với hồ sơ khám",
        body: "Không cần mở thêm một phần mềm hay một bảng tính riêng cho kho.",
        points: [
          "Nhập, xuất, kiểm kê",
          "Điều chuyển và yêu cầu cấp hàng",
          "Đơn đặt hàng nhà cung cấp",
        ],
        shot: "Ảnh chụp màn hình: phiếu nhập, xuất, kiểm kê",
      },
      {
        eyebrow: "Công nợ nhà cung cấp",
        title: "Biết còn nợ nhà cung cấp bao nhiêu",
        body: "Tiền còn nợ được theo dõi cho từng nhà cung cấp, tính theo từng đơn nhập, để cuối tháng không phải đối chiếu lại từ giấy tờ.",
        points: [],
        shot: "Ảnh chụp màn hình: công nợ nhà cung cấp theo đơn nhập",
      },
    ],
    notice:
      "Phần mềm chưa có báo cáo lãi lỗ toàn diện và chưa quản lý công nợ hay trả góp của bệnh nhân. Công nợ ở trang này là công nợ với nhà cung cấp.",
    faqHeading: "Câu hỏi về kho thuốc",
    faqs: [
      {
        q: "FEFO là gì?",
        a: "FEFO là hết hạn trước xuất trước. Phần mềm xuất lô có hạn dùng gần nhất trước để thuốc không bị tồn đến lúc hết hạn.",
      },
      {
        q: "Phần mềm có cảnh báo thuốc sắp hết hạn không?",
        a: "Có. Phần mềm cảnh báo các lô sắp hết hạn.",
      },
      {
        q: "Công nợ nhà cung cấp theo dõi thế nào?",
        a: "Theo từng đơn nhập, để biết còn nợ từng nhà cung cấp bao nhiêu.",
      },
      {
        q: "Dữ liệu kho lưu ở đâu?",
        a: "Tuỳ cách cài: tại phòng khám, trên máy chủ riêng (VPS), hoặc SaaS (sắp có).",
      },
    ],
  },
];

/** Luồng khám 5 bước ở trang tổng hợp; bước chưa có trang riêng thì không có slug */
export const flow: { title: string; body: string; slug?: string }[] = [
  {
    title: "Đặt lịch và tiếp nhận",
    body: "Lịch hẹn và tiếp nhận bệnh nhân.",
    slug: "dat-lich-tiep-nhan",
  },
  { title: "Khám bệnh", body: "Bệnh án điện tử, mã bệnh ICD-10.", slug: "kham-benh" },
  { title: "Cận lâm sàng", body: "Chỉ định và nhận kết quả." },
  { title: "Kê đơn và điều trị", body: "Đơn thuốc và theo dõi điều trị." },
  { title: "Thu ngân", body: "Thanh toán tại quầy." },
];

/** Các phần chưa có trang riêng, hiện ở dạng nhãn */
export const upcoming: string[] = [
  "Cận lâm sàng",
  "Kê đơn và điều trị",
  "Thu ngân và sổ quỹ",
  "Lịch làm việc nhân sự",
  "Nhiều chi nhánh và phân quyền",
  "Báo cáo điều hành",
];

export function featureUrl(slug: string): string {
  return `/tinh-nang/${slug}`;
}
