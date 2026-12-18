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
    "Lọc hóa đơn mua vào, bán ra theo ngày, trạng thái, mã số thuế rồi xuất Excel chạy nền tới hàng chục nghìn hóa đơn: danh sách 20 cột theo Cổng Thuế, bảng kê chi tiết 29 cột hoặc mẫu tùy chỉnh cột lưu sẵn.",
  heading: "Xuất bảng kê hóa đơn ra Excel, chi tiết đến từng dòng hàng hóa",
  lead:
    "Lọc đúng nhóm hóa đơn cần làm, rồi xuất mẫu chuẩn của Cổng Thuế hoặc tự chọn cột và lưu thành mẫu riêng. Lượt xuất lớn chạy nền trên máy chủ và tự tải về khi hoàn tất.",
  heroImage: shot("invoice-list", "Danh sách hóa đơn mua vào với bộ lọc và nút xuất Excel"),
  blocks: [
    {
      title: "Lọc trước, xuất sau",
      paragraphs: [
        "File Excel xuất ra đúng theo bộ lọc đang áp dụng trên danh sách hóa đơn mua vào hoặc bán ra. Trước khi xuất, nếu khoảng ngày chọn vẫn còn phần chưa đồng bộ đủ từ Cổng Thuế, hệ thống cảnh báo để bạn chọn đồng bộ bổ sung hoặc vẫn tiếp tục xuất.",
      ],
      points: [
        "Khoảng ngày lập hóa đơn",
        "Trạng thái hóa đơn: mới, thay thế, điều chỉnh, đã bị thay thế, đã bị điều chỉnh, đã bị hủy",
        "Kết quả kiểm tra của cơ quan thuế, ví dụ đã cấp mã, nhận không mã, có mã từ máy tính tiền",
        "Mã số thuế người bán, mã số thuế người mua",
        "Nhà cung cấp hóa đơn điện tử của người bán",
        "Tìm theo số hóa đơn, tên, mã số thuế hoặc trường bổ sung",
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
        "Hàng hóa đặc trưng (số khung, số máy, thông tin vận chuyển)",
      ],
    },
    {
      title: "Tùy chỉnh cột và lưu mẫu xuất theo doanh nghiệp",
      paragraphs: [
        "Ngoài 2 mẫu mặc định của Cổng Thuế, bạn có thể chọn, sắp xếp lại, đổi tên tiêu đề cột (như ngày ký số, số tài khoản/ngân hàng người bán, mã khách hàng, số tiền bằng chữ, các thuế suất...) và bật tắt dòng tiêu đề đầu trang.",
        "Các trường chỉ có trong file XML gốc sẽ được tự động trích xuất khi bạn đưa vào mẫu. Lượt xuất lớn tới 50.000 hóa đơn (tổng hợp) và 30.000 hóa đơn (chi tiết) chạy nền qua hàng đợi để không làm treo trình duyệt.",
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
