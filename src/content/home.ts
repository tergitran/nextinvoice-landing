import { shot } from "./screens";

type Summary = { before: string; after: string };

export const HOME = {
  metaTitle: "Next Invoice: Đồng bộ và quản lý hóa đơn điện tử từ Cổng Thuế",
  metaDescription:
    "Next Invoice lấy hóa đơn mua vào, bán ra từ Cổng hóa đơn điện tử của Tổng cục Thuế, kèm chi tiết hàng hóa và file XML gốc. Xuất bảng kê Excel, tải PDF gốc, kiểm tra mã số thuế nhà cung cấp.",
  heading: "Hóa đơn mua vào, bán ra tự về từ Cổng Thuế mỗi ngày",
  lead:
    "Next Invoice đăng nhập Cổng hóa đơn điện tử thay bạn, lấy đủ hóa đơn thường và hóa đơn khởi tạo từ máy tính tiền, kèm chi tiết hàng hóa và file XML gốc. Kế toán chỉ cần lọc, đối chiếu và xuất bảng kê.",
  heroPoints: [
    "Dùng trên trình duyệt, không cần cài đặt",
    "Nhiều mã số thuế trong một tài khoản",
    "Chỉ trừ hạn mức với hóa đơn mới, đồng bộ lại không tính thêm",
  ],
  heroImage: shot("dashboard", "Màn hình tổng quan Next Invoice với số liệu hóa đơn mua vào, bán ra"),

  featuresTitle: "Thay những việc lặp lại trên Cổng Thuế",
  featuresLead:
    "Mỗi tính năng dưới đây thay cho một việc kế toán đang làm bằng tay mỗi kỳ thuế.",
  featureSummaries: {
    "dong-bo-hoa-don": {
      before: "Đăng nhập, nhập captcha, chọn từng loại hóa đơn và từng khoảng ngày trên Cổng Thuế.",
      after: "Chọn khoảng ngày và loại hóa đơn một lần. Sau đó hệ thống tự lấy hóa đơn mới mỗi đêm.",
    },
    "tai-hoa-don-goc": {
      before: "Mở trang tra cứu của từng nhà cung cấp hóa đơn, nhập mã tra cứu để lấy từng file PDF.",
      after: "XML lưu sẵn cho mỗi hóa đơn. PDF gốc tải hàng loạt, kèm file báo cáo tờ nào chưa lấy được.",
    },
    "xuat-bang-ke-excel": {
      before: "Mở từng hóa đơn để chép lại tên hàng, số lượng, đơn giá, thuế suất vào Excel.",
      after: "Xuất bảng kê chi tiết, mỗi dòng hàng hóa là một dòng Excel, theo đúng bộ lọc đang chọn.",
    },
    "kiem-tra-ma-so-thue": {
      before: "Tra từng mã số thuế người bán để biết doanh nghiệp còn hoạt động hay không.",
      after: "Dán cả danh sách mã số thuế, xem trạng thái hoạt động của tất cả và xuất ra Excel.",
    },
    "quan-ly-nhieu-ma-so-thue": {
      before: "Đăng xuất, đăng nhập qua lại giữa tài khoản Cổng Thuế của từng doanh nghiệp.",
      after: "Mọi mã số thuế nằm trong một tài khoản, mỗi mã có số liệu và trạng thái kết nối riêng.",
    },
  } satisfies Record<string, Summary> as Record<string, Summary>,
  featuresAside:
    "Tài khoản mới được tặng hạn mức hóa đơn để dùng thử với dữ liệu thật của doanh nghiệp.",

  stepsTitle: "Bắt đầu trong ba bước",
  steps: [
    {
      title: "Tạo tài khoản",
      body: "Đăng ký bằng email. Tài khoản mới có sẵn hạn mức hóa đơn để dùng thử.",
    },
    {
      title: "Thêm mã số thuế",
      body: "Nhập mã số thuế và mật khẩu tài khoản tra cứu của doanh nghiệp trên hoadondientu.gdt.gov.vn.",
    },
    {
      title: "Chọn khoảng ngày và đồng bộ",
      body: "Chọn loại hóa đơn, khoảng ngày rồi bấm đồng bộ. Từ đêm đó, hóa đơn mới được lấy tự động.",
    },
  ],

  audienceTitle: "Phù hợp với ai",
  audiences: [
    {
      title: "Doanh nghiệp tự làm kế toán",
      body: "Kế toán nội bộ cần có đủ hóa đơn đầu vào, đầu ra mỗi kỳ để đối chiếu với chứng từ và kê khai.",
      points: [
        "Hóa đơn mới về mỗi sáng, không phải chờ đến cuối kỳ mới tải",
        "Bảng kê chi tiết hàng hóa để nhập liệu và đối chiếu",
        "Theo dõi thuế GTGT đầu ra, đầu vào theo tháng, quý, năm",
      ],
    },
    {
      title: "Kế toán dịch vụ, đại lý thuế",
      body: "Một người phụ trách nhiều doanh nghiệp, mỗi doanh nghiệp một tài khoản Cổng Thuế.",
      points: [
        "Thêm nhiều mã số thuế, không giới hạn số lượng",
        "Biết ngay mã số thuế nào cần đăng nhập lại",
        "Hạn mức hóa đơn dùng chung cho mọi mã số thuế",
      ],
    },
  ],

  toolsTitle: "Công cụ miễn phí, không cần đăng ký",
  toolsLead: "Dùng ngay trên trình duyệt cho những việc cần làm nhanh với một vài hóa đơn hoặc mã số thuế.",

  ctaTitle: "Kết nối mã số thuế đầu tiên và xem hóa đơn của bạn",
  ctaLead: "Tạo tài khoản, thêm mã số thuế, chọn khoảng ngày cần lấy. Hóa đơn hiện ra ngay khi lượt đồng bộ hoàn tất.",
};
