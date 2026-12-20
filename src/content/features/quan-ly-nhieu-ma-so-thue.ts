import { Building2 } from "lucide-react";
import type { FeaturePage } from "./types";
import { shot } from "../screens";

export const quanLyNhieuMaSoThue: FeaturePage = {
  slug: "quan-ly-nhieu-ma-so-thue",
  icon: Building2,
  navLabel: "Quản lý nhiều mã số thuế",
  navDescription: "Nhiều doanh nghiệp, một tài khoản, một ví hạn mức hóa đơn dùng chung",
  metaTitle: "Quản lý hóa đơn của nhiều mã số thuế trên một tài khoản",
  metaDescription:
    "Thêm nhiều mã số thuế vào một tài khoản Fintra. Theo dõi trạng thái kết nối Cổng Thuế, số liệu mua vào, bán ra, thuế GTGT từng doanh nghiệp và dùng chung hạn mức hóa đơn.",
  heading: "Quản lý hóa đơn của nhiều mã số thuế trên một tài khoản",
  lead:
    "Dành cho kế toán phụ trách nhiều doanh nghiệp. Mỗi mã số thuế có dữ liệu, lịch đồng bộ và trạng thái kết nối riêng. Hạn mức hóa đơn dùng chung cho cả tài khoản.",
  heroImage: shot("tax-accounts", "Danh sách mã số thuế với trạng thái kết nối Cổng Thuế"),
  blocks: [
    {
      title: "Kết nối mã số thuế theo gói đang dùng",
      paragraphs: [
        "Số mã số thuế tối đa tùy theo gói. Mỗi mã số thuế được kết nối bằng tài khoản tra cứu riêng của doanh nghiệp trên Cổng Thuế. Tên doanh nghiệp được lấy từ hồ sơ trên Cổng Thuế khi kết nối.",
        "Dữ liệu của bạn tách biệt với người dùng khác. Nếu cùng một mã số thuế được thêm ở tài khoản Fintra khác, hai bên không thấy dữ liệu của nhau.",
      ],
    },
    {
      title: "Biết mã số thuế nào cần xử lý",
      paragraphs: [
        "Phiên đăng nhập Cổng Thuế hết hạn sau một thời gian. Hệ thống tự đăng nhập lại và tự nhận dạng captcha. Nếu mật khẩu đã đổi hoặc không đăng nhập được, mã số thuế đó được đánh dấu cần đăng nhập lại để bạn cập nhật.",
      ],
    },
    {
      title: "Số liệu của từng doanh nghiệp trên một màn hình",
      paragraphs: [
        "Chọn mã số thuế và kỳ xem theo tháng, quý hoặc năm, màn hình tổng quan hiển thị:",
      ],
      points: [
        "Số hóa đơn mua vào, bán ra",
        "Tiền hàng chưa thuế và tiền thuế của mỗi chiều",
        "Chênh lệch thuế GTGT đầu ra và đầu vào: dự kiến phải nộp hoặc còn được khấu trừ",
        "Biểu đồ mua vào, bán ra theo kỳ",
        "Hóa đơn và lượt đồng bộ gần nhất",
      ],
      image: shot("dashboard", "Màn hình tổng quan với số liệu mua vào, bán ra và thuế GTGT"),
    },
    {
      title: "Đính kèm chứng từ và quản lý dung lượng lưu trữ",
      image: shot("storage", "Hạn mức hóa đơn và dung lượng đã dùng cho XML, PDF và tệp đính kèm"),
      paragraphs: [
        "Mỗi hóa đơn có thể đính kèm thêm tệp chứng từ (PDF, hình ảnh) và xem trước trực tiếp trên trình duyệt. Trong mục Gói và dung lượng, bạn theo dõi dung lượng đã dùng cho XML, PDF gốc và tệp đính kèm theo từng mã số thuế, đồng thời dọn dẹp các file đệm khi cần.",
      ],
    },
    {
      title: "Một ví hạn mức cho mọi mã số thuế",
      paragraphs: [
        "Với gói hạn mức, các doanh nghiệp dùng chung một số dư. Mỗi hóa đơn mới lưu lần đầu trừ một lượt. Với gói theo năm, bạn có thể đồng bộ không giới hạn số hóa đơn trong thời hạn gói, theo số mã số thuế và dung lượng được cấp.",
      ],
    },
  ],
  notes: [
    "Số liệu thuế GTGT trên màn hình tổng quan được tính từ hóa đơn đã đồng bộ, dùng để theo dõi. Số liệu kê khai cần đối chiếu theo quy định.",
  ],
  related: ["dong-bo-hoa-don", "kiem-tra-ma-so-thue"],
};
