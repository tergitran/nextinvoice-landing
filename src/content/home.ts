import { shot } from "./screens";

type Summary = { before: string; after: string };

export const HOME = {
  metaTitle: "Fintra: Đồng bộ và quản lý hóa đơn điện tử từ Cổng Thuế",
  metaDescription:
    "Fintra lấy hóa đơn mua vào, bán ra từ Cổng hóa đơn điện tử của Tổng cục Thuế, kèm chi tiết hàng hóa và file XML gốc. Xuất bảng kê Excel tùy chỉnh cột, tải XML/PDF gốc hàng loạt, kiểm tra rủi ro hóa đơn và mã số thuế nhà cung cấp.",
  heading: "Đồng bộ hóa đơn mua vào, bán ra từ Cổng Thuế",
  lead:
    "Chọn kỳ cần đối chiếu hoặc bật lịch đồng bộ cho từng mã số thuế. Fintra tập hợp hóa đơn thường và hóa đơn máy tính tiền để bạn kiểm tra chi tiết, tải file gốc và xuất bảng kê Excel.",
  heroPoints: [
    "Dùng trên trình duyệt, không cần cài đặt",
    "Chuyển giữa các doanh nghiệp trong cùng tài khoản",
    "Đồng bộ lại hóa đơn đã lưu không tốn thêm hạn mức",
  ],
  heroImage: shot("dashboard", "Màn hình tổng quan Fintra với số liệu hóa đơn mua vào, bán ra"),

  featuresTitle: "Thay những việc lặp lại trên Cổng Thuế",
  featuresLead:
    "Mỗi tính năng dưới đây thay cho một việc kế toán đang làm bằng tay mỗi kỳ thuế.",
  featureSummaries: {
    "dong-bo-hoa-don": {
      before: "Đăng nhập, nhập captcha, chọn từng loại hóa đơn và từng khoảng ngày trên Cổng Thuế.",
      after: "Chọn khoảng ngày và loại hóa đơn một lần. Hệ thống tự nhận diện khoảng thiếu để đồng bộ bổ sung và lấy hóa đơn mới khi bạn bật lịch tự động.",
    },
    "tai-hoa-don-goc": {
      before: "Mở trang tra cứu của từng nhà cung cấp hóa đơn, nhập mã tra cứu để lấy từng file PDF.",
      after: "Tải XML khi Cổng Thuế có file và PDF gốc từ nhà cung cấp được hỗ trợ. Xuất hàng loạt dạng ZIP kèm file Excel báo cáo rõ từng hóa đơn không tải được hoặc chưa có XML.",
    },
    "xuat-bang-ke-excel": {
      before: "Mở từng hóa đơn để chép lại tên hàng, số lượng, đơn giá, thuế suất vào Excel.",
      after: "Xuất bảng kê chạy nền tới hàng chục nghìn hóa đơn theo bộ lọc đang chọn, hỗ trợ tùy chỉnh cột và lưu mẫu xuất riêng.",
    },
    "kiem-tra-ma-so-thue": {
      before: "Tra từng mã số thuế người bán để biết doanh nghiệp còn hoạt động hay không.",
      after: "Dán danh sách mã số thuế để tra hàng loạt ra Excel, đồng thời kiểm tra rủi ro hóa đơn về chữ ký số và đối chiếu Cổng Thuế.",
    },
    "quan-ly-nhieu-ma-so-thue": {
      before: "Đăng xuất, đăng nhập qua lại giữa tài khoản Cổng Thuế của từng doanh nghiệp.",
      after: "Mọi mã số thuế nằm trong một tài khoản, có số liệu, chứng từ đính kèm, trạng thái kết nối và thống kê dung lượng đã dùng.",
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
      body: "Chọn loại hóa đơn, khoảng ngày rồi bấm đồng bộ. Bật lịch tự động nếu bạn muốn lấy hóa đơn mới mỗi ngày.",
    },
  ],

  audienceTitle: "Phù hợp với ai",
  audiences: [
    {
      title: "Doanh nghiệp tự làm kế toán",
      body: "Kế toán nội bộ cần có đủ hóa đơn đầu vào, đầu ra mỗi kỳ để đối chiếu với chứng từ và kê khai.",
      points: [
        "Đặt lịch lấy hóa đơn mới hằng ngày",
        "Bảng kê chi tiết hàng hóa để nhập liệu và đối chiếu",
        "Theo dõi thuế GTGT đầu ra, đầu vào theo tháng, quý, năm",
      ],
    },
    {
      title: "Kế toán dịch vụ, đại lý thuế",
      body: "Một người phụ trách nhiều doanh nghiệp, mỗi doanh nghiệp một tài khoản Cổng Thuế.",
      points: [
        "Chọn gói theo số mã số thuế đang quản lý",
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
