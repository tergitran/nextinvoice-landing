import { FileDown } from "lucide-react";
import type { FeaturePage } from "./types";
import { shot } from "../screens";

export const taiHoaDonGoc: FeaturePage = {
  slug: "tai-hoa-don-goc",
  icon: FileDown,
  navLabel: "Tải XML và PDF gốc",
  navDescription: "XML lưu sẵn từ Cổng Thuế, PDF lấy từ trang tra cứu của nhà cung cấp hóa đơn",
  metaTitle: "Tải file XML và PDF gốc của hóa đơn điện tử",
  metaDescription:
    "Lưu file XML gốc từ Cổng Thuế cho từng hóa đơn và tải PDF bản gốc từ trang tra cứu của Viettel, VNPT, MISA, BKAV, EasyInvoice và nhiều nhà cung cấp khác. Tải lẻ hoặc cả lô dạng ZIP.",
  heading: "Tải file XML và PDF gốc của hóa đơn, từng tờ hoặc cả lô",
  lead:
    "XML được tải từ Cổng Thuế và lưu sẵn cho mỗi hóa đơn. PDF bản gốc được lấy từ trang tra cứu của đơn vị phát hành, bạn không phải mở từng website và nhập mã tra cứu bằng tay.",
  heroImage: shot("original-pdf", "Các thao tác xuất Excel, tải PDF gốc và tải XML trên danh sách hóa đơn"),
  blocks: [
    {
      title: "XML gốc lưu sẵn cho từng hóa đơn",
      paragraphs: [
        "Sau khi đồng bộ, file XML của hóa đơn được tải từ Cổng Thuế và lưu trên hệ thống. Bạn tải lẻ từ màn hình chi tiết hóa đơn, hoặc chọn nhiều hóa đơn để tải về một file ZIP.",
      ],
    },
    {
      title: "Hóa đơn không có XML trên Cổng Thuế được ghi rõ lý do",
      paragraphs: [
        "Một số hóa đơn không có hồ sơ gốc trên Cổng Thuế. Trường hợp này thường gặp ở hóa đơn khởi tạo từ máy tính tiền, xăng dầu, viễn thông và điện. Next Invoice ghi lại thông báo của Cổng Thuế và đánh dấu hóa đơn đã hoàn tất, thay vì thử tải lại nhiều lần.",
        "Với những hóa đơn này, file gốc cần lấy trên trang tra cứu của người bán hoặc của nhà cung cấp hóa đơn điện tử.",
      ],
    },
    {
      title: "PDF gốc lấy từ trang tra cứu của nhà cung cấp",
      paragraphs: [
        "Hệ thống nhận diện đơn vị cung cấp hóa đơn điện tử cho người bán, rồi lấy file PDF từ trang tra cứu tương ứng. Với trang tra cứu có captcha, hệ thống tự nhận dạng captcha.",
      ],
    },
    {
      title: "Tải PDF hàng loạt, có file báo cáo kết quả",
      paragraphs: [
        "Chọn nhiều hóa đơn và tải PDF gốc một lần. File ZIP tải về có kèm một file Excel ghi kết quả của từng hóa đơn: tải được hay không, và lý do nếu không tải được.",
      ],
    },
    {
      title: "Bản in dựng từ dữ liệu XML",
      paragraphs: [
        "Khi cần xem nhanh hoặc in, hệ thống dựng hóa đơn từ dữ liệu XML theo mẫu nền trống đồng, có mã QR. Đây là bản thể hiện từ dữ liệu, không thay thế file PDF do người bán phát hành.",
      ],
      image: shot("invoice-detail", "Màn hình chi tiết hóa đơn với các nút tải XML và PDF"),
    },
  ],
  lists: [
    {
      title: "Đơn vị đang hỗ trợ tải PDF gốc",
      intro:
        "Danh sách được bổ sung dần. Khi trang tra cứu của một đơn vị thay đổi hoặc tạm ngừng, việc tải PDF từ đơn vị đó có thể bị gián đoạn.",
      groups: [
        {
          label: "Nhà cung cấp hóa đơn điện tử",
          items: [
            "Viettel S-Invoice",
            "VNPT-Invoice",
            "MISA meInvoice",
            "BKAV eHoadon",
            "EasyInvoice (Softdreams)",
            "FAST e-Invoice",
            "Thái Sơn E-Invoice",
            "CyberBill (CyberLotus)",
            "M-INVOICE",
            "MatBao Invoice",
            "WIN-INVOICE",
            "VietInvoice",
            "SmartSign",
            "MS-INVOICE",
            "VININVOICE",
            "VIN-HOADON",
            "NGP INVOICE",
            "KK VAT",
            "VN-Invoice",
            "eVAT (TTL)",
            "TS24",
            "T-VAN HILO",
            "Sapo",
          ],
        },
        {
          label: "Người bán tự phát hành hóa đơn",
          items: [
            "Grab",
            "Be",
            "Petrolimex",
            "PVOIL",
            "VETC",
            "Bách Hóa Xanh",
            "Thế Giới Di Động / Điện Máy Xanh",
          ],
        },
      ],
    },
  ],
  notes: [
    "Với đơn vị chưa được hỗ trợ, kết quả tải sẽ ghi rõ để bạn tra cứu thủ công trên trang của người bán.",
    "Không cần đăng nhập: bạn có thể thử lấy PDF gốc của một hóa đơn bằng công cụ Tra cứu hóa đơn gốc, giới hạn 10 lượt mỗi giờ.",
  ],
  related: ["dong-bo-hoa-don", "xuat-bang-ke-excel"],
};
