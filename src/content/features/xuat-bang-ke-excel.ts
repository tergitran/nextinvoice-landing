import { Sheet } from "lucide-react";
import type { FeaturePage } from "./types";
import { shot } from "../screens";

const COMMON_HEAD = [
  "STT",
  "Ký hiệu mẫu số",
  "Ký hiệu hóa đơn",
  "Số hóa đơn",
  "Ngày lập",
  "MST người bán/MST người xuất hàng",
  "Tên người bán/Tên người xuất hàng",
  "MST người mua/MST người nhận hàng",
  "Tên người mua/Tên người nhận hàng",
  "Địa chỉ người mua",
];

const COMMON_TAIL = [
  "Tổng tiền chưa thuế",
  "Tổng tiền thuế",
  "Tổng tiền chiết khấu thương mại",
  "Tổng tiền phí",
  "Tổng tiền thanh toán",
  "Đơn vị tiền tệ",
  "Tỷ giá",
  "Trạng thái hóa đơn",
  "Hóa đơn gốc",
  "Kết quả kiểm tra hóa đơn",
];

const ITEM_COLUMNS = [
  "Tính chất",
  "Loại hàng hoá đặc trưng",
  "Tên hàng hóa, dịch vụ",
  "ĐVT",
  "Số lượng",
  "Đơn giá",
  "Chiết khấu",
  "Thuế suất",
  "Thành tiền chưa có thuế GTGT",
];

export const xuatBangKeExcel: FeaturePage = {
  slug: "xuat-bang-ke-excel",
  icon: Sheet,
  navLabel: "Xuất bảng kê Excel",
  navDescription: "Danh sách hóa đơn theo cột của Cổng Thuế và bảng kê chi tiết từng dòng hàng hóa",
  metaTitle: "Xuất bảng kê hóa đơn điện tử ra Excel",
  metaDescription:
    "Lọc hóa đơn mua vào, bán ra theo ngày, trạng thái, mã số thuế rồi xuất Excel: danh sách 20 cột theo Cổng Thuế hoặc bảng kê chi tiết hàng hóa, dịch vụ 29 cột.",
  heading: "Xuất bảng kê hóa đơn ra Excel, chi tiết đến từng dòng hàng hóa",
  lead:
    "Lọc đúng nhóm hóa đơn cần làm, rồi xuất một trong hai mẫu: danh sách hóa đơn theo cột của Cổng Thuế, hoặc bảng kê chi tiết từng mặt hàng với số lượng, đơn giá và thuế suất.",
  heroImage: shot("invoice-list", "Danh sách hóa đơn mua vào với bộ lọc và nút xuất Excel"),
  blocks: [
    {
      title: "Lọc trước, xuất sau",
      paragraphs: [
        "File Excel xuất ra đúng theo bộ lọc đang áp dụng trên danh sách hóa đơn mua vào hoặc bán ra.",
      ],
      points: [
        "Khoảng ngày lập hóa đơn",
        "Trạng thái hóa đơn: mới, thay thế, điều chỉnh, đã bị thay thế, đã bị điều chỉnh, đã bị hủy",
        "Kết quả kiểm tra của cơ quan thuế, ví dụ đã cấp mã, nhận không mã, có mã từ máy tính tiền",
        "Mã số thuế người bán, mã số thuế người mua",
        "Nhà cung cấp hóa đơn điện tử của người bán",
        "Tìm theo số hóa đơn, tên hoặc mã số thuế",
      ],
    },
    {
      title: "Mẫu 1: Danh sách hóa đơn, 20 cột",
      paragraphs: [
        "Thứ tự cột giống file tải từ Cổng Thuế. Cột Hóa đơn gốc cho biết hóa đơn thay thế hoặc điều chỉnh này liên quan tới hóa đơn nào, để bạn đối chiếu mà không phải mở từng tờ.",
      ],
    },
    {
      title: "Mẫu 2: Bảng kê chi tiết hàng hóa, dịch vụ, 29 cột",
      paragraphs: [
        "Mỗi dòng hàng hóa trên hóa đơn là một dòng Excel. Ngoài thông tin chung của hóa đơn, bảng kê có thêm 9 cột hàng hóa, trong đó cột Tính chất phân biệt hàng hóa, dịch vụ với khuyến mại, chiết khấu thương mại và dòng ghi chú.",
      ],
      points: [
        "Hàng hóa, dịch vụ",
        "Khuyến mại",
        "Chiết khấu thương mại",
        "Ghi chú, diễn giải",
      ],
    },
  ],
  lists: [
    {
      title: "Cột của mẫu Danh sách hóa đơn",
      groups: [{ items: [...COMMON_HEAD, ...COMMON_TAIL] }],
      numbered: true,
    },
    {
      title: "Cột hàng hóa thêm vào ở mẫu Bảng kê chi tiết",
      intro: "9 cột này nằm ngay sau cột Địa chỉ người mua. Các cột còn lại giống mẫu Danh sách hóa đơn.",
      groups: [{ items: ITEM_COLUMNS }],
      numbered: true,
    },
  ],
  notes: [
    "Số tiền trong file giữ dạng số để bạn tính toán tiếp trong Excel.",
    "Bảng kê chi tiết chỉ có dòng hàng hóa với những hóa đơn đã lấy xong chi tiết từ Cổng Thuế.",
  ],
  related: ["dong-bo-hoa-don", "kiem-tra-ma-so-thue"],
};
