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
          "Một công ty nhiều chi nhánh: khám tách theo chi nhánh, hồ sơ bệnh nhân dùng chung",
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
        a: "Được. Một công ty có thể có nhiều chi nhánh, dữ liệu khám tách bạch theo chi nhánh, hồ sơ bệnh nhân dùng chung, phân quyền theo vai trò từng người.",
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
    slug: "can-lam-sang",
    name: "Cận lâm sàng",
    tag: "Bước 3",
    icon: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8",
    summary:
      "Chỉ định xét nghiệm, chẩn đoán hình ảnh, thăm dò chức năng ngay khi khám. Kết quả và file đính kèm nằm chung hồ sơ bệnh nhân.",
    seoTitle: "Cận lâm sàng: chỉ định và nhận kết quả",
    seoDescription:
      "Cận lâm sàng trên NEXA Med: chỉ định xét nghiệm, chẩn đoán hình ảnh, thăm dò chức năng ngay khi khám, kết quả và file đính kèm nằm chung hồ sơ bệnh nhân.",
    h1: "Chỉ định cận lâm sàng ngay khi khám, kết quả nằm chung hồ sơ bệnh nhân",
    lead: "Xét nghiệm, chẩn đoán hình ảnh và thăm dò chức năng được chỉ định trên màn hình khám. Kết quả và file đính kèm quay về đúng hồ sơ, không nằm rải rác ở nhiều nơi.",
    heroShot:
      "Ảnh chụp màn hình: danh sách chỉ định cận lâm sàng của một lượt khám (bản demo 0.9.7)",
    stepsEyebrow: "Cách cận lâm sàng vận hành",
    stepsHeading: "Từ lúc bác sĩ chỉ định đến lúc có kết quả trong hồ sơ",
    steps: [
      {
        title: "Chỉ định ngay khi khám",
        body: "Bác sĩ chỉ định ngay trên màn hình khám, không phải chuyển sang phần mềm khác.",
      },
      {
        title: "Ba nhóm cận lâm sàng",
        body: "Xét nghiệm, chẩn đoán hình ảnh và thăm dò chức năng.",
      },
      {
        title: "Kết quả về đúng hồ sơ",
        body: "Kết quả và file đính kèm nằm chung ở tab Hình ảnh và Tài liệu của bệnh nhân.",
      },
      {
        title: "Xem lại cùng bệnh án",
        body: "Kết quả nằm trong hồ sơ nên xem lại cùng bệnh án. Có tuỳ chọn xem DICOM.",
      },
    ],
    details: [
      {
        eyebrow: "Điểm nổi bật",
        title: "Chỉ định và kết quả không rời khỏi hồ sơ bệnh nhân",
        body: "Cận lâm sàng là một phần của lượt khám, không phải một hệ thống riêng. Bác sĩ chỉ định ở đâu thì xem lại kết quả ở đó.",
        points: [
          "Chỉ định xét nghiệm, chẩn đoán hình ảnh, thăm dò chức năng trên màn hình khám",
          "Kết quả và file đính kèm nằm cùng hồ sơ, theo từng bệnh nhân",
          "Chọn đúng nhóm: xét nghiệm, chẩn đoán hình ảnh hoặc thăm dò chức năng",
        ],
        shot: "Ảnh chụp màn hình: chỉ định cận lâm sàng trên màn hình khám",
      },
      {
        eyebrow: "Hình ảnh và Tài liệu",
        title: "Phim chụp, ảnh lâm sàng và giấy tờ có chỗ riêng",
        body: "Tab Hình ảnh và Tài liệu của bệnh nhân gom phim chụp, ảnh lâm sàng và giấy tờ liên quan, kèm chế độ xem DICOM.",
        points: [
          "Lưu phim chụp, ảnh lâm sàng, giấy tờ theo từng bệnh nhân",
          "Có tuỳ chọn xem DICOM",
          "Có nhóm Hình ảnh và Tài liệu bệnh nhân riêng, bật theo gói",
        ],
        shot: "Ảnh chụp màn hình: tab Hình ảnh và Tài liệu của bệnh nhân",
      },
      {
        eyebrow: "Đối tác xét nghiệm",
        title: "Gửi mẫu sang đơn vị xét nghiệm bên ngoài",
        body: "Phòng khám không tự xét nghiệm có thể chuyển mẫu sang đối tác. Đây là phần bật thêm theo yêu cầu.",
        points: [
          "Chuyển mẫu sang đơn vị xét nghiệm bên ngoài",
          "Bật thêm cho bất kỳ gói nào, theo yêu cầu",
        ],
        shot: "Ảnh chụp màn hình: gửi mẫu cho đối tác xét nghiệm",
      },
    ],
    notice:
      "Phần mềm chưa nối máy xét nghiệm (LIS) và chưa tích hợp hệ thống lưu trữ hình ảnh y tế (PACS). Kết quả hiện được đính kèm vào hồ sơ, không tự chạy từ máy sang phần mềm.",
    faqHeading: "Câu hỏi về cận lâm sàng",
    faqs: [
      {
        q: "Cận lâm sàng có trong gói nào?",
        a: "Gói Phòng khám và gói Chuỗi phòng khám có sẵn. Gói Phòng mạch bật thêm khi cần. Nhóm Hình ảnh và Tài liệu bệnh nhân có sẵn ở gói Chuỗi, hai gói còn lại bật thêm.",
      },
      {
        q: "Phần mềm có nối được máy xét nghiệm không?",
        a: "Chưa. NEXA Med chưa tích hợp máy xét nghiệm (LIS) và hệ thống lưu trữ hình ảnh y tế (PACS).",
      },
      {
        q: "Xem phim chụp DICOM được không?",
        a: "Được. Tab Hình ảnh và Tài liệu của bệnh nhân có tuỳ chọn xem DICOM.",
      },
      {
        q: "Gửi mẫu cho đơn vị xét nghiệm bên ngoài thì sao?",
        a: "Có phần Gửi mẫu đối tác xét nghiệm, bật thêm theo yêu cầu cho bất kỳ gói nào.",
      },
    ],
  },
  {
    slug: "ke-don-dieu-tri",
    name: "Kê đơn và điều trị",
    tag: "Bước 4",
    icon: "M9 3h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4",
    summary:
      "Kê đơn thuốc, hẹn tái khám, lập đợt điều trị. In đơn thuốc và bệnh án điện tử theo mẫu MS 15/BV-01.",
    seoTitle: "Kê đơn và điều trị",
    seoDescription:
      "Kê đơn và điều trị trên NEXA Med: kê đơn thuốc, hẹn tái khám, lập đợt điều trị, in đơn thuốc và bệnh án điện tử theo mẫu MS 15/BV-01.",
    h1: "Kê đơn, hẹn tái khám và theo dõi đợt điều trị trong cùng một hồ sơ",
    lead: "Kê đơn xong là in được ngay đơn thuốc và bệnh án theo mẫu. Bệnh nhân cần tái khám hay điều trị nhiều lần thì có hẹn và đợt điều trị đi kèm.",
    heroShot: "Ảnh chụp màn hình: kê đơn thuốc cho một lượt khám (bản demo 0.9.7)",
    stepsEyebrow: "Cách kê đơn và điều trị vận hành",
    stepsHeading: "Từ lúc kê đơn đến lúc hẹn bệnh nhân quay lại",
    steps: [
      {
        title: "Kê đơn thuốc",
        body: "Kê đơn ngay trong lượt khám, cùng màn hình với bệnh án.",
      },
      {
        title: "In đơn và bệnh án",
        body: "In đơn thuốc và bệnh án điện tử theo mẫu MS 15/BV-01.",
      },
      {
        title: "Hẹn tái khám",
        body: "Hẹn tái khám tạo danh sách bệnh nhân cần gọi lại theo hẹn.",
      },
      {
        title: "Lập đợt điều trị",
        body: "Lập đợt điều trị và theo dõi điều trị cho bệnh nhân.",
      },
    ],
    details: [
      {
        eyebrow: "Điểm nổi bật",
        title: "Đơn thuốc và bệnh án in đúng mẫu quy định",
        body: "Đơn thuốc và bệnh án điện tử in theo mẫu MS 15/BV-01, căn cứ Thông tư 13/2025/TT-BYT. Kê đơn là một phần của khám bệnh trong NEXA Core, gói nào cũng có.",
        points: [
          "Kê đơn cùng màn hình với chẩn đoán ICD-10",
          "In đơn thuốc và bệnh án mẫu MS 15/BV-01",
          "Dữ liệu đã ký không ghi đè, sửa là tạo bản đính chính có lý do",
        ],
        shot: "Ảnh chụp màn hình: đơn thuốc in theo mẫu",
      },
      {
        eyebrow: "Tái khám",
        title: "Không để bệnh nhân hẹn xong rồi quên",
        body: "Hẹn tái khám tạo ra danh sách bệnh nhân cần gọi lại theo hẹn. Đây là phần bật thêm theo yêu cầu cho bất kỳ gói nào.",
        points: [
          "Hẹn tái khám trên hồ sơ bệnh nhân",
          "Danh sách bệnh nhân cần gọi lại theo ngày hẹn",
          "Lập đợt điều trị và theo dõi điều trị",
        ],
        shot: "Ảnh chụp màn hình: danh sách bệnh nhân cần gọi lại tái khám",
      },
    ],
    notice:
      "Liên thông đơn thuốc quốc gia đã được phát triển nhưng chưa kiểm thử với cổng thật, nên chưa nên coi là sẵn sàng dùng. Phần mềm cũng chưa có chữ ký số, hiện dùng chữ ký logic ghi nhận người ký và thời điểm ký.",
    faqHeading: "Câu hỏi về kê đơn và điều trị",
    faqs: [
      {
        q: "Đơn thuốc in theo mẫu nào?",
        a: "Đơn thuốc và bệnh án điện tử in theo mẫu MS 15/BV-01, căn cứ Thông tư 13/2025/TT-BYT.",
      },
      {
        q: "Hẹn tái khám có trong gói nào?",
        a: "Hẹn tái khám là phần bật thêm theo yêu cầu cho bất kỳ gói nào, không nằm sẵn trong NEXA Core.",
      },
      {
        q: "Có liên thông đơn thuốc quốc gia không?",
        a: "Đã phát triển nhưng chưa kiểm thử với cổng thật. Phần này bật thêm theo yêu cầu, hãy hỏi NEXA Solution về tình trạng mới nhất.",
      },
      {
        q: "Đơn đã in rồi có sửa được không?",
        a: "Dữ liệu lâm sàng đã ký không bị ghi đè hay xoá cứng. Sửa là tạo bản đính chính có ghi lý do và người sửa.",
      },
    ],
  },
  {
    slug: "thu-ngan-so-quy",
    name: "Thu ngân và sổ quỹ",
    tag: "Bước 5",
    icon: "M3 7h18v12H3zM3 11h18M7 15h3",
    summary:
      "Thu tiền theo bảng giá có hiệu lực theo thời gian, ví tạm ứng, phiếu thu, hoàn tiền và đối chiếu sổ quỹ cuối ca.",
    seoTitle: "Thu ngân và sổ quỹ",
    seoDescription:
      "Thu ngân trên NEXA Med: thu tiền theo bảng giá có hiệu lực theo thời gian, ví tạm ứng, phiếu thu, hoàn tiền, sổ quỹ và chốt ca cuối ngày.",
    h1: "Thu tiền đúng giá theo thời điểm, đối chiếu sổ quỹ ngay cuối ca",
    lead: "Thu ngân tính tiền theo bảng giá đang có hiệu lực, in phiếu thu, dùng ví tạm ứng nếu bệnh nhân đã nộp trước. Cuối ca có sổ quỹ để đối chiếu.",
    heroShot: "Ảnh chụp màn hình: thu ngân và phiếu thu (bản demo 0.9.7)",
    stepsEyebrow: "Cách thu ngân vận hành",
    stepsHeading: "Từ lúc tính tiền đến lúc chốt ca",
    steps: [
      {
        title: "Tính tiền theo bảng giá",
        body: "Giá lấy theo bảng giá đang có hiệu lực tại thời điểm thu.",
      },
      {
        title: "Dùng ví tạm ứng",
        body: "Dùng ví tạm ứng nếu bệnh nhân có nộp trước.",
      },
      {
        title: "In phiếu thu",
        body: "In phiếu thu cho bệnh nhân. Cần hoàn tiền thì có chức năng hoàn tiền.",
      },
      {
        title: "Chốt ca, đối chiếu sổ quỹ",
        body: "Cuối ca tổng kết tiền đã thu và đối chiếu với sổ quỹ.",
      },
    ],
    details: [
      {
        eyebrow: "Bảng giá có thời hạn",
        title: "Đổi giá theo mốc thời gian, hoá đơn cũ giữ nguyên giá cũ",
        body: "Bảng giá có ngày hiệu lực. Đổi giá theo mốc thời gian, còn hoá đơn đã lập giữ nguyên giá cũ.",
        points: [
          "Giá theo thời gian hiệu lực, không phải sửa đè giá cũ",
          "Hoá đơn đã lập giữ nguyên giá tại thời điểm đó",
          "Có bảng giá khuyến mại",
        ],
        shot: "Ảnh chụp màn hình: bảng giá dịch vụ theo thời gian hiệu lực",
      },
      {
        eyebrow: "Thu ngân và chốt ca",
        title: "Phiếu thu, hoàn tiền và tổng kết tiền cuối ca",
        body: "Thu ngân là một phần của NEXA Core, gói nào cũng có. Cuối ca phần mềm tổng kết tiền để thu ngân và quản lý đối chiếu.",
        points: ["In phiếu thu", "Hoàn tiền", "Tổng kết tiền cuối ca"],
        shot: "Ảnh chụp màn hình: chốt ca và tổng kết tiền cuối ca",
      },
      {
        eyebrow: "Sổ quỹ",
        title: "Tiền ngoài tiền khám và ví nộp trước có sổ riêng",
        body: "Sổ quỹ ghi tiền vào, tiền ra trong ngày, gồm cả thu chi tiền mặt ngoài tiền khám và ví nộp trước của bệnh nhân.",
        points: [
          "Thu chi tiền mặt ngoài tiền khám",
          "Ví tạm ứng của bệnh nhân",
          "Đối chiếu sổ quỹ cuối ca",
        ],
        shot: "Ảnh chụp màn hình: sổ quỹ và thu chi trong ngày",
      },
    ],
    notice:
      "Phần mềm chưa tính chi trả bảo hiểm y tế (chỉ lưu thông tin thẻ), chưa có công nợ hay trả góp của bệnh nhân, chưa có bảng giá nhiều đối tượng.",
    faqHeading: "Câu hỏi về thu ngân và sổ quỹ",
    faqs: [
      {
        q: "Đổi giá dịch vụ thì hoá đơn cũ có bị đổi theo không?",
        a: "Không. Bảng giá có thời hạn, hoá đơn đã lập giữ nguyên giá cũ.",
      },
      {
        q: "Thu ngân và sổ quỹ có trong gói nào?",
        a: "Thu ngân và chốt ca nằm trong NEXA Core, gói nào cũng có. Sổ quỹ, thu chi và ví tạm ứng có sẵn ở gói Phòng khám và Chuỗi, gói Phòng mạch bật thêm.",
      },
      {
        q: "Có tính chi trả bảo hiểm y tế không?",
        a: "Chưa. Phần mềm chỉ lưu và in thông tin thẻ BHYT, không tính phần BHYT chi trả.",
      },
      {
        q: "Có quản lý công nợ hay trả góp của bệnh nhân không?",
        a: "Chưa. Phần công nợ trong phần mềm là công nợ với nhà cung cấp, không phải của bệnh nhân.",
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
      "Phần mềm chưa quản lý công nợ hay trả góp của bệnh nhân. Công nợ ở trang này là công nợ với nhà cung cấp.",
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
  {
    slug: "lich-lam-viec",
    name: "Lịch làm việc nhân sự",
    tag: "Vận hành",
    icon: "M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8",
    summary: "Đăng ký ca theo tháng, đơn xin nghỉ có duyệt, đổi ca. Phân theo tầng và chi nhánh.",
    seoTitle: "Lịch làm việc nhân sự",
    seoDescription:
      "Lịch làm việc nhân sự trên NEXA Med: đăng ký ca theo tháng, đơn xin nghỉ có duyệt, đổi ca, phân theo tầng và chi nhánh.",
    h1: "Xếp ca, duyệt đơn nghỉ và đổi ca ngay trong phần mềm phòng khám",
    lead: "Lịch làm việc của bác sĩ, điều dưỡng và nhân viên nằm cùng phần mềm với lịch khám, không phải giữ thêm một bảng tính riêng.",
    heroShot: "Ảnh chụp màn hình: lịch làm việc nhân sự theo tháng (bản demo 0.9.7)",
    stepsEyebrow: "Cách lịch làm việc vận hành",
    stepsHeading: "Từ lúc đăng ký ca đến lúc đổi ca",
    steps: [
      {
        title: "Đăng ký ca theo tháng",
        body: "Nhân viên đăng ký ca làm việc theo từng tháng.",
      },
      {
        title: "Xếp ca",
        body: "Xếp ca, phân theo tầng và chi nhánh.",
      },
      {
        title: "Xin nghỉ có duyệt",
        body: "Đơn xin nghỉ có duyệt.",
      },
      {
        title: "Đổi ca",
        body: "Đổi ca giữa các nhân viên.",
      },
    ],
    details: [
      {
        eyebrow: "Điểm nổi bật",
        title: "Một lịch chung cho cả phòng khám, chia theo tầng và chi nhánh",
        body: "Phòng khám nhiều tầng hoặc nhiều chi nhánh xem lịch đúng phần của mình thay vì một bảng dài cho tất cả.",
        points: [
          "Đăng ký ca theo tháng",
          "Đơn xin nghỉ có người duyệt",
          "Đổi ca giữa các nhân viên",
          "Phân theo tầng và chi nhánh",
        ],
        shot: "Ảnh chụp màn hình: lịch ca theo tầng và chi nhánh",
      },
    ],
    notice:
      "Lịch làm việc chỉ gồm đăng ký ca, nghỉ có duyệt và đổi ca như mô tả ở trên. Cần chức năng nào ngoài danh sách này, hãy hỏi NEXA Solution trước khi quyết định.",
    faqHeading: "Câu hỏi về lịch làm việc nhân sự",
    faqs: [
      {
        q: "Lịch làm việc có trong gói nào?",
        a: "Gói Phòng khám và gói Chuỗi có sẵn. Gói Phòng mạch bật thêm khi cần.",
      },
      {
        q: "Nhân viên xin nghỉ như thế nào?",
        a: "Qua đơn xin nghỉ có duyệt trên phần mềm. Có cả chức năng đổi ca giữa các nhân viên.",
      },
      {
        q: "Có chia lịch theo chi nhánh được không?",
        a: "Được. Lịch làm việc phân theo tầng và chi nhánh.",
      },
    ],
  },
  {
    slug: "nhieu-chi-nhanh",
    name: "Nhiều chi nhánh và phân quyền",
    tag: "Vận hành",
    icon: "M4 21V5l8-2v18M12 9l8 2v10M2 21h20M8 9h1M8 13h1M8 17h1",
    summary:
      "Một công ty nhiều chi nhánh: dữ liệu khám tách theo chi nhánh, hồ sơ bệnh nhân dùng chung, mỗi vai trò chỉ thấy đúng phần việc của mình.",
    seoTitle: "Nhiều chi nhánh và phân quyền",
    seoDescription:
      "Nhiều chi nhánh trên NEXA Med: hồ sơ bệnh nhân dùng chung, dữ liệu khám tách theo chi nhánh, phân quyền theo vai trò, báo cáo toàn hệ thống.",
    h1: "Quản lý nhiều chi nhánh, mỗi người chỉ thấy đúng phần việc của mình",
    lead: "Một công ty có thể có nhiều chi nhánh. Dữ liệu khám tách theo từng chi nhánh, còn hồ sơ bệnh nhân dùng chung nên bệnh nhân sang chi nhánh khác vẫn được xem bệnh cũ. Mỗi vai trò thấy đúng phần việc của mình.",
    heroShot: "Ảnh chụp màn hình: chọn chi nhánh và phân quyền theo vai trò (bản demo 0.9.7)",
    stepsEyebrow: "Cách nhiều chi nhánh vận hành",
    stepsHeading: "Từ một phòng khám đến cả chuỗi",
    steps: [
      {
        title: "Một công ty, nhiều chi nhánh",
        body: "Một công ty có thể có nhiều chi nhánh trong cùng một hệ thống.",
      },
      {
        title: "Khám tách, hồ sơ dùng chung",
        body: "Dữ liệu khám tách bạch theo chi nhánh. Hồ sơ bệnh nhân dùng chung toàn công ty.",
      },
      {
        title: "Phân quyền theo vai trò",
        body: "Lễ tân, bác sĩ, điều dưỡng, thu ngân, kho, quản lý, mỗi vai trò chỉ thấy phần việc của mình.",
      },
      {
        title: "Mọi thay đổi có dấu vết",
        body: "Nhật ký kiểm toán chỉ thêm, biết ai làm gì và làm lúc nào.",
      },
    ],
    details: [
      {
        eyebrow: "Phân quyền",
        title: "Vai trò theo vị trí làm việc, nhật ký không xoá được",
        body: "Phân quyền và nhật ký kiểm toán nằm trong NEXA Core, không tách bán, vì là căn cứ tuân thủ Thông tư 13/2025/TT-BYT.",
        points: [
          "Vai trò theo vị trí: lễ tân, bác sĩ, điều dưỡng, thu ngân, kho, quản lý",
          "Mỗi vai trò chỉ thấy đúng phần việc của mình",
          "Nhật ký kiểm toán chỉ thêm, không xoá",
        ],
        shot: "Ảnh chụp màn hình: phân quyền theo vai trò và nhật ký kiểm toán",
      },
      {
        eyebrow: "Nhiều chi nhánh",
        title: "Bệnh nhân sang chi nhánh khác vẫn có đủ bệnh sử",
        body: "Hồ sơ bệnh nhân dùng chung toàn công ty, còn dữ liệu khám tách bạch theo từng chi nhánh. Nhóm Nhiều chi nhánh dành cho gói Chuỗi phòng khám.",
        points: [
          "Hồ sơ bệnh nhân dùng chung: sang chi nhánh khác khám vẫn xem được bệnh cũ",
          "Dữ liệu khám tách bạch theo chi nhánh",
          "Báo cáo toàn hệ thống",
          "Điều chuyển kho giữa các chi nhánh",
          "Lịch làm việc phân theo chi nhánh",
        ],
        shot: "Ảnh chụp màn hình: báo cáo toàn hệ thống nhiều chi nhánh",
      },
    ],
    notice:
      "Nhiều chi nhánh là nhóm riêng của gói Chuỗi phòng khám và bắt buộc dùng hạ tầng tập trung (máy chủ riêng), vì các chi nhánh phải dùng chung một cơ sở dữ liệu.",
    faqHeading: "Câu hỏi về nhiều chi nhánh và phân quyền",
    faqs: [
      {
        q: "Nhiều chi nhánh có trong gói nào?",
        a: "Chỉ gói Chuỗi phòng khám. Hai gói còn lại dành cho một cơ sở. Phân quyền và nhật ký kiểm toán thì gói nào cũng có.",
      },
      {
        q: "Bệnh nhân khám ở chi nhánh khác có xem được bệnh cũ không?",
        a: "Được. Hồ sơ bệnh nhân dùng chung toàn công ty nên bệnh nhân sang chi nhánh khác khám vẫn xem được bệnh cũ. Riêng dữ liệu khám thì tách bạch theo chi nhánh.",
      },
      {
        q: "Nhiều chi nhánh cần cài đặt thế nào?",
        a: "Bắt buộc hạ tầng tập trung, tức máy chủ riêng (VPS), vì các chi nhánh dùng chung một cơ sở dữ liệu.",
      },
      {
        q: "Nhật ký kiểm toán có xoá được không?",
        a: "Không. Nhật ký chỉ thêm, mọi thay đổi đều biết ai làm và làm lúc nào.",
      },
    ],
  },
  {
    slug: "bao-cao",
    name: "Tổng quan và báo cáo",
    tag: "Vận hành",
    icon: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6",
    summary:
      "Màn hình đầu theo vai trò, số liệu trong ngày. Trung tâm báo cáo: doanh thu theo kỳ, theo bác sĩ, vận hành, lãi lỗ, lãi gộp thuốc và vật tư.",
    seoTitle: "Tổng quan và báo cáo",
    seoDescription:
      "Báo cáo trên NEXA Med: màn hình Tổng quan theo vai trò, số liệu trong ngày, doanh thu theo kỳ và theo bác sĩ, báo cáo vận hành, lãi gộp thuốc và vật tư.",
    h1: "Mở phần mềm là thấy số liệu trong ngày, đúng với vai trò của bạn",
    lead: "Màn hình đầu tiên là trang Tổng quan theo vai trò. Muốn xem sâu hơn thì có Trung tâm báo cáo: doanh thu, vận hành, lãi gộp thuốc và vật tư.",
    heroShot: "Ảnh chụp màn hình: trang Tổng quan theo vai trò quản lý (bản demo 0.9.7)",
    stepsEyebrow: "Cách báo cáo vận hành",
    stepsHeading: "Từ số liệu trong ngày đến báo cáo theo kỳ",
    steps: [
      {
        title: "Mở trang Tổng quan",
        body: "Màn hình đầu theo vai trò.",
      },
      {
        title: "Thấy đúng vai trò",
        body: "Mỗi vai trò thấy phần số liệu liên quan đến việc của mình.",
      },
      {
        title: "Số liệu trong ngày",
        body: "Số liệu cập nhật trong ngày, kèm báo cáo ngày.",
      },
      {
        title: "Báo cáo theo kỳ",
        body: "Cần xem sâu hơn thì mở Trung tâm báo cáo.",
      },
    ],
    details: [
      {
        eyebrow: "Tổng quan và báo cáo ngày",
        title: "Màn hình đầu tiên đã có số của ngày hôm nay",
        body: "Tổng quan và Báo cáo ngày nằm trong NEXA Core, gói nào cũng có.",
        points: ["Màn hình đầu theo vai trò", "Số liệu cập nhật trong ngày", "Báo cáo ngày"],
        shot: "Ảnh chụp màn hình: trang Tổng quan trong ngày",
      },
      {
        eyebrow: "Trung tâm báo cáo",
        title: "Doanh thu theo kỳ, theo bác sĩ, vận hành, lãi gộp thuốc",
        body: "Trung tâm báo cáo là nhóm mở rộng, có sẵn ở gói Phòng khám và Chuỗi, gói Phòng mạch bật thêm.",
        points: [
          "Doanh thu theo kỳ",
          "Doanh thu theo bác sĩ",
          "Báo cáo vận hành",
          "Báo cáo lãi lỗ",
          "Lãi gộp thuốc và vật tư",
          "Báo cáo toàn hệ thống khi dùng nhiều chi nhánh",
        ],
        shot: "Ảnh chụp màn hình: Trung tâm báo cáo, doanh thu theo kỳ",
      },
    ],
    notice:
      "Trung tâm báo cáo là nhóm mở rộng, gói Phòng mạch cần bật thêm. Báo cáo toàn hệ thống nhiều chi nhánh chỉ có ở gói Chuỗi phòng khám.",
    faqHeading: "Câu hỏi về báo cáo",
    faqs: [
      {
        q: "Trung tâm báo cáo có trong gói nào?",
        a: "Gói Phòng khám và gói Chuỗi có sẵn. Gói Phòng mạch bật thêm. Màn hình Tổng quan và Báo cáo ngày thì gói nào cũng có.",
      },
      {
        q: "Có báo cáo lãi lỗ không?",
        a: "Có. Ngoài ra có doanh thu theo kỳ và theo bác sĩ, báo cáo vận hành, lãi gộp thuốc và vật tư.",
      },
      {
        q: "Số liệu trên Tổng quan cập nhật khi nào?",
        a: "Số liệu cập nhật trong ngày.",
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
  { title: "Cận lâm sàng", body: "Chỉ định và nhận kết quả.", slug: "can-lam-sang" },
  {
    title: "Kê đơn và điều trị",
    body: "Đơn thuốc và theo dõi điều trị.",
    slug: "ke-don-dieu-tri",
  },
  { title: "Thu ngân", body: "Thanh toán tại quầy.", slug: "thu-ngan-so-quy" },
];

export function featureUrl(slug: string): string {
  return `/tinh-nang/${slug}`;
}
