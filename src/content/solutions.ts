import { Briefcase, Store, type LucideIcon } from "lucide-react";
import type { Screenshot } from "./features";
import { shot } from "./screens";

export type WorkflowStep = {
  when: string;
  title: string;
  body: string;
  /** Feature page slug that explains this step in detail. */
  feature: string;
};

export type SolutionPage = {
  slug: string;
  icon: LucideIcon;
  navLabel: string;
  navDescription: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  lead: string;
  heroImage: Screenshot;
  problemTitle: string;
  problem: string[];
  workflowTitle: string;
  workflow: WorkflowStep[];
  fitTitle: string;
  fit: string[];
};

export const SOLUTIONS: SolutionPage[] = [
  {
    slug: "doanh-nghiep",
    icon: Store,
    navLabel: "Doanh nghiệp tự làm kế toán",
    navDescription: "Đủ hóa đơn đầu vào, đầu ra mỗi kỳ mà không phải tải tay từ Cổng Thuế",
    metaTitle: "Quản lý hóa đơn điện tử cho kế toán nội bộ doanh nghiệp",
    metaDescription:
      "Kế toán nội bộ có sẵn hóa đơn mua vào, bán ra từ Cổng Thuế mỗi ngày, rà soát nhà cung cấp, xuất bảng kê chi tiết hàng hóa và theo dõi thuế GTGT theo kỳ.",
    heading: "Kế toán nội bộ có đủ hóa đơn mỗi kỳ, không phải tải tay từ Cổng Thuế",
    lead:
      "Fintra giữ danh sách hóa đơn mua vào, bán ra của doanh nghiệp luôn cập nhật. Đến cuối kỳ, kế toán chỉ còn việc đối chiếu và kê khai.",
    heroImage: shot("sales-list", "Danh sách hóa đơn bán ra của doanh nghiệp trên Fintra"),
    problemTitle: "Cuối kỳ thường mất thời gian ở đâu",
    problem: [
      "Hóa đơn đầu vào đến từ nhiều nhà cung cấp: qua email, qua tin nhắn, có khi không được gửi. Nguồn đầy đủ nhất là Cổng Thuế, nhưng mỗi lần lấy phải đăng nhập, nhập captcha, chọn từng loại hóa đơn và từng khoảng ngày.",
      "Tải xong danh sách vẫn chưa hết việc. Kế toán còn phải mở từng hóa đơn để lấy chi tiết hàng hóa, tìm file PDF trên trang của người bán và kiểm tra nhà cung cấp còn hoạt động hay không.",
    ],
    workflowTitle: "Một kỳ làm việc với Fintra",
    workflow: [
      {
        when: "Mỗi ngày",
        title: "Hóa đơn mới tự về",
        body: "Hệ thống đồng bộ mỗi đêm, lấy hóa đơn phát sinh từ đầu ngày hôm trước. Chi tiết hàng hóa và file XML được lấy tiếp ngay sau đó.",
        feature: "dong-bo-hoa-don",
      },
      {
        when: "Khi nhận chứng từ",
        title: "Tìm và đối chiếu hóa đơn",
        body: "Tìm theo số hóa đơn, tên hoặc mã số thuế đối tác. Lọc riêng hóa đơn thay thế, điều chỉnh hoặc đã bị hủy để không bỏ sót khi đối chiếu.",
        feature: "xuat-bang-ke-excel",
      },
      {
        when: "Trước khi kê khai",
        title: "Rà soát nhà cung cấp và rủi ro hóa đơn",
        body: "Dán danh sách mã số thuế người bán để kiểm tra trạng thái hoạt động hàng loạt, hoặc kiểm tra rủi ro từng hóa đơn về chữ ký số và đối chiếu Cổng Thuế.",
        feature: "kiem-tra-ma-so-thue",
      },
      {
        when: "Cuối kỳ",
        title: "Xuất bảng kê và lưu hồ sơ",
        body: "Xuất danh sách hóa đơn hoặc bảng kê chi tiết hàng hóa theo mẫu Cổng Thuế hoặc mẫu tùy chỉnh cột. Tải XML và PDF gốc dạng ZIP, kèm file Excel liệt kê rõ các hóa đơn chưa tải được nếu có.",
        feature: "tai-hoa-don-goc",
      },
      {
        when: "Bất cứ lúc nào",
        title: "Theo dõi thuế GTGT",
        body: "Màn hình tổng quan cho thấy thuế GTGT đầu ra, đầu vào và phần chênh lệch theo tháng, quý hoặc năm.",
        feature: "quan-ly-nhieu-ma-so-thue",
      },
    ],
    fitTitle: "Phù hợp khi doanh nghiệp",
    fit: [
      "Nhận hóa đơn đầu vào từ nhiều nhà cung cấp khác nhau",
      "Có hóa đơn khởi tạo từ máy tính tiền ở chiều mua vào hoặc bán ra",
      "Cần bảng kê chi tiết đến từng mặt hàng để nhập liệu hoặc đối chiếu kho",
      "Có nhiều pháp nhân hoặc chi nhánh có mã số thuế riêng",
    ],
  },
  {
    slug: "ke-toan-dich-vu",
    icon: Briefcase,
    navLabel: "Kế toán dịch vụ, đại lý thuế",
    navDescription: "Theo dõi hóa đơn của nhiều doanh nghiệp khách hàng trên một tài khoản",
    metaTitle: "Quản lý hóa đơn điện tử cho kế toán dịch vụ và đại lý thuế",
    metaDescription:
      "Thêm mã số thuế của từng khách hàng vào một tài khoản Fintra, chuyển qua lại giữa các doanh nghiệp, biết ngay mã số thuế nào cần xử lý và dùng chung hạn mức hóa đơn.",
    heading: "Theo dõi hóa đơn của nhiều doanh nghiệp khách hàng trên một tài khoản",
    lead:
      "Kế toán dịch vụ và đại lý thuế thêm mã số thuế của từng khách hàng vào Fintra, rồi chuyển qua lại giữa các doanh nghiệp mà không phải đăng nhập lại Cổng Thuế.",
    heroImage: shot("account-switcher", "Chọn doanh nghiệp cần làm việc từ danh sách mã số thuế"),
    problemTitle: "Khi phụ trách nhiều doanh nghiệp",
    problem: [
      "Mỗi khách hàng có một tài khoản Cổng Thuế, một mật khẩu và một lần nhập captcha riêng. Cuối kỳ, việc tải hóa đơn lặp lại đúng một quy trình cho từng doanh nghiệp.",
      "Khi khách hàng đổi mật khẩu Cổng Thuế mà không báo, kế toán thường chỉ phát hiện lúc cần lấy hóa đơn gấp.",
    ],
    workflowTitle: "Cách làm việc với nhiều mã số thuế",
    workflow: [
      {
        when: "Khi nhận khách hàng mới",
        title: "Thêm mã số thuế và lấy các kỳ trước",
        body: "Nhập mã số thuế và mật khẩu Cổng Thuế của khách hàng, rồi đồng bộ theo quý hoặc nửa năm để có đủ dữ liệu các kỳ đã qua.",
        feature: "dong-bo-hoa-don",
      },
      {
        when: "Mỗi ngày",
        title: "Biết mã số thuế nào cần xử lý",
        body: "Danh sách mã số thuế hiển thị trạng thái kết nối. Mã số thuế không đăng nhập được Cổng Thuế được đánh dấu để bạn liên hệ khách hàng.",
        feature: "quan-ly-nhieu-ma-so-thue",
      },
      {
        when: "Cuối kỳ",
        title: "Làm lần lượt từng doanh nghiệp",
        body: "Chọn doanh nghiệp ở thanh trên cùng, lọc hóa đơn của kỳ, xuất bảng kê Excel theo mẫu tùy chỉnh và tải ZIP XML/PDF gốc. Xong thì chọn doanh nghiệp tiếp theo từ cùng danh sách, không phải đăng xuất hay đăng nhập lại.",
        feature: "xuat-bang-ke-excel",
      },
      {
        when: "Khi đối soát chi phí",
        title: "Xem hạn mức đã dùng cho từng khách hàng",
        body: "Lịch sử đồng bộ lọc được theo mã số thuế, ghi số hóa đơn mới và hạn mức đã trừ của từng lượt.",
        feature: "dong-bo-hoa-don",
      },
    ],
    fitTitle: "Phù hợp khi bạn",
    fit: [
      "Phụ trách sổ sách cho nhiều doanh nghiệp cùng lúc",
      "Cần dữ liệu các kỳ trước khi nhận khách hàng mới",
      "Muốn một ví hạn mức chung thay vì mua riêng cho từng doanh nghiệp",
      "Cần biết sớm khi tài khoản Cổng Thuế của khách hàng không còn đăng nhập được",
    ],
  },
];

export const solutionHref = (slug: string) => `/giai-phap/${slug}`;

export function getSolution(slug: string): SolutionPage | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
