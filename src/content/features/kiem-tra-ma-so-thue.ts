import { ShieldCheck } from "lucide-react";
import type { FeaturePage } from "./types";
import { shot } from "../screens";

export const kiemTraMaSoThue: FeaturePage = {
  slug: "kiem-tra-ma-so-thue",
  icon: ShieldCheck,
  navLabel: "Kiểm tra MST người bán",
  navDescription: "Tra trạng thái hoạt động của nhiều nhà cung cấp trong một lần",
  metaTitle: "Kiểm tra trạng thái mã số thuế nhà cung cấp hàng loạt",
  metaDescription:
    "Dán danh sách mã số thuế nhà cung cấp, tra trạng thái hoạt động, cơ quan thuế quản lý, địa chỉ trụ sở trong một lần và xuất kết quả ra Excel.",
  heading: "Kiểm tra trạng thái mã số thuế của nhà cung cấp, hàng loạt",
  lead:
    "Dán danh sách mã số thuế người bán, tra trạng thái hoạt động của tất cả trong một lần và xuất kết quả ra Excel để rà soát trước khi kê khai.",
  heroImage: shot("tax-status", "Bảng kết quả tra cứu trạng thái mã số thuế nhà cung cấp"),
  blocks: [
    {
      title: "Dán cả danh sách, không cần tra từng mã",
      paragraphs: [
        "Sao chép cột mã số thuế người bán từ file Excel danh sách hóa đơn mua vào, hoặc từ bất kỳ bảng tính nào, rồi dán vào ô tra cứu.",
      ],
      points: [
        "Các mã số thuế ngăn cách bằng xuống dòng, dấu phẩy hoặc khoảng trắng",
        "Mã số thuế trùng được gộp lại",
        "Mã số thuế sai định dạng được liệt kê riêng và bỏ qua khi tra cứu",
        "Hỗ trợ mã số thuế đơn vị phụ thuộc, ví dụ 0101234567-001",
      ],
    },
    {
      title: "Kết quả có những thông tin gì",
      paragraphs: [
        "Mỗi mã số thuế trả về các thông tin dưới đây, tùy theo dữ liệu nguồn có. Kết quả xuất được ra Excel với đúng các cột này.",
      ],
      points: [
        "Tên người nộp thuế",
        "Trạng thái hoạt động",
        "Cơ quan thuế quản lý",
        "Địa chỉ trụ sở",
        "Người đại diện",
        "Số điện thoại",
        "Thời gian cập nhật của nguồn dữ liệu",
      ],
    },
    {
      title: "Nguồn dữ liệu",
      paragraphs: [
        "Hệ thống ưu tiên dữ liệu công khai trên Cổng hóa đơn điện tử của Tổng cục Thuế. Khi nguồn này không trả kết quả, hệ thống tra tiếp ở các nguồn tra cứu công khai khác. Kết quả của mỗi mã số thuế được lưu tạm 24 giờ.",
      ],
    },
  ],
  notes: [
    "Trạng thái mã số thuế phản ánh dữ liệu tại thời điểm nguồn cập nhật. Kết quả dùng để rà soát, không thay thế văn bản xác nhận của cơ quan thuế.",
    "Không cần đăng nhập: công cụ Tra cứu mã số thuế miễn phí cho phép tra tối đa 50 mã số thuế mỗi lần, 10 lượt mỗi phút.",
  ],
  related: ["xuat-bang-ke-excel", "quan-ly-nhieu-ma-so-thue"],
};
