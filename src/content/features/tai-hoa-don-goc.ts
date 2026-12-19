import { FileDown } from "lucide-react";
import type { FeaturePage } from "./types";
import { shot } from "../screens";

export const taiHoaDonGoc: FeaturePage = {
  slug: "tai-hoa-don-goc",
  icon: FileDown,
  navLabel: "Tải XML và PDF gốc",
  navDescription: "XML từ Cổng Thuế, PDF lấy từ trang tra cứu của nhà cung cấp hóa đơn",
  metaTitle: "Tải file XML và PDF gốc của hóa đơn điện tử",
  metaDescription:
    "Lưu file XML gốc từ Cổng Thuế khi có hồ sơ và tải PDF bản gốc từ trang tra cứu của Viettel, VNPT, MISA, BKAV, EasyInvoice, EFY và nhiều nhà cung cấp khác. Tải lẻ hoặc cả lô dạng ZIP kèm báo cáo Excel.",
  heading: "Tải file XML và PDF gốc của hóa đơn, từng tờ hoặc cả lô",
  lead:
    "Fintra lấy XML khi Cổng Thuế có hồ sơ gốc và tải PDF từ các nhà cung cấp được hỗ trợ. Khi tải hàng loạt, bạn có thể xem lý do thiếu từng file trong báo cáo Excel.",
  heroImage: shot("original-pdf", "Danh sách hóa đơn được hỗ trợ tải PDF gốc và các trường hợp cần tra cứu thủ công"),
  blocks: [
    {
      title: "Tải XML hàng loạt dạng ZIP kèm báo cáo Excel",
      paragraphs: [
        "Sau khi đồng bộ, Fintra lưu các file XML lấy được từ Cổng Thuế. Bạn tải lẻ từ màn hình hóa đơn, hoặc xuất hàng loạt tới 20.000 hóa đơn mỗi lượt qua hàng đợi chạy nền.",
        "Nếu trong khoảng thời gian xuất có hóa đơn chưa đồng bộ xong XML, tải bị lỗi hoặc không tồn tại XML trên Cổng Thuế, bạn vẫn có thể chọn xuất ngay. File ZIP tải về gồm toàn bộ XML hợp lệ kèm file Excel liệt kê rõ từng hóa đơn không tải được và nguyên nhân cụ thể.",
      ],
      image: shot("xml-export", "Cảnh báo khoảng ngày còn thiếu khi xuất XML và tùy chọn đồng bộ bổ sung"),
    },
    {
      title: "Hóa đơn không có XML trên Cổng Thuế được ghi rõ lý do",
      paragraphs: [
        "Một số hóa đơn không có hồ sơ gốc trên Cổng Thuế. Trường hợp này thường gặp ở hóa đơn khởi tạo từ máy tính tiền, xăng dầu, viễn thông và điện. Fintra ghi lại thông báo của Cổng Thuế và đánh dấu hóa đơn đã hoàn tất, thay vì thử tải lại nhiều lần.",
        "Với những hóa đơn này, file gốc cần lấy trên trang tra cứu của người bán hoặc của nhà cung cấp hóa đơn điện tử.",
      ],
    },
    {
      title: "PDF gốc lấy từ trang tra cứu và lưu đệm trên đám mây",
      paragraphs: [
        "Hệ thống nhận diện đơn vị cung cấp hóa đơn điện tử cho người bán, tự nhận dạng captcha để lấy file PDF từ trang tra cứu tương ứng. PDF sau khi tải được lưu đệm trên kho lưu trữ đám mây để các lần xem và tải lại mở ngay lập tức.",
      ],
    },
    {
      title: "Tải PDF hàng loạt, có file báo cáo kết quả",
      paragraphs: [
        "Chọn nhiều hóa đơn và tải PDF gốc một lần. Nếu khoảng thời gian lọc chưa đồng bộ đủ, hệ thống cảnh báo để bạn chọn đồng bộ bổ sung hoặc vẫn tiếp tục xuất. File ZIP tải về có kèm một file Excel ghi kết quả từng hóa đơn: tải được hay không, và mã tra cứu cùng đường dẫn tra cứu thủ công nếu chưa tải tự động được.",
      ],
    },
    {
      title: "Bản in dựng từ dữ liệu XML",
      paragraphs: [
        "Khi cần xem nhanh hoặc in hàng loạt theo mẫu bản thể hiện của Cục Thuế, hệ thống dựng hóa đơn từ dữ liệu XML theo mẫu nền trống đồng, có mã QR. Đây là bản thể hiện từ dữ liệu, không thay thế file PDF do người bán phát hành.",
      ],
      image: shot("invoice-detail", "Bản thể hiện hóa đơn và các tùy chọn in"),
    },
  ],
  lists: [
    {
      title: "Đơn vị đang hỗ trợ tải PDF gốc tự động",
      intro:
        "Danh sách được bổ sung dần. Với các đơn vị chưa hỗ trợ tải tự động (như Grab, FAST, PVOIL, TS24, Vietcombank, VININVOICE, Hóa đơn 30s...), hệ thống vẫn hiển thị mã tra cứu, đường dẫn cổng tra cứu và hướng dẫn trong bảng kết quả.",
      groups: [
        {
          label: "Nhà cung cấp hóa đơn điện tử",
          items: [
            "Viettel S-Invoice",
            "VNPT-Invoice",
            "MISA meInvoice",
            "BKAV eHoadon",
            "EasyInvoice (Softdreams)",
            "EFY iHOADON",
            "Thái Sơn E-Invoice",
            "CyberLotus (CyberBill)",
            "M-INVOICE",
            "MatBao Invoice",
            "WIN-INVOICE",
            "VietInvoice",
            "SmartSign",
            "VIN-HOADON (Visnam)",
            "NGP INVOICE (Ngô Gia Phát)",
            "KK VAT",
            "VN-Invoice",
            "eVAT (TTL)",
            "T-VAN HILO",
            "Sapo",
          ],
        },
        {
          label: "Người bán tự phát hành hóa đơn",
          items: [
            "Petrolimex",
            "VETC",
            "Be",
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
