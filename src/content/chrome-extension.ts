import { Puzzle } from "lucide-react";
import type { FeaturePage } from "./features";
import { shot } from "./screens";

export const CHROME_STORE_URL = "https://chromewebstore.google.com/detail/kknggdjmcaanhlmadhamfpdopeihpnjc";

export const chromeExtension: FeaturePage = {
  slug: "tien-ich-chrome",
  icon: Puzzle,
  navLabel: "Tiện ích Chrome",
  navDescription: "Xuất Excel, tải PDF gốc, tra MST ngay trên trang Cổng Thuế; tự điền captcha",
  metaTitle: "Tiện ích Chrome Next Invoice cho trang Cổng Thuế",
  metaDescription:
    "Tiện ích Chrome miễn phí: thêm nút Excel chi tiết, PDF gốc và tra cứu tình trạng MST vào trang tra cứu hóa đơn trên hoadondientu.gdt.gov.vn, tự nhận dạng và điền mã captcha.",
  heading: "Tiện ích Chrome: thao tác ngay trên trang tra cứu của Cổng Thuế",
  lead:
    "Tiện ích thêm một thanh công cụ vào bảng tra cứu hóa đơn trên hoadondientu.gdt.gov.vn và tự điền mã captcha trên các trang đăng nhập. Cài miễn phí từ Chrome Web Store.",
  heroImage: shot("ext-toolbar", "Thanh công cụ Next Invoice trên trang tra cứu hóa đơn của Cổng Thuế"),
  blocks: [
    {
      title: "Ba thao tác cho hóa đơn đang chọn",
      paragraphs: [
        "Chọn một dòng trong bảng kết quả tra cứu trên Cổng Thuế, thanh công cụ Next Invoice hiện số hóa đơn đang chọn và ba nút:",
      ],
      points: [
        "Excel chi tiết: lấy chi tiết hàng hóa của hóa đơn từ Cổng Thuế và xuất ra file Excel",
        "PDF gốc: tải file PDF bản gốc từ trang tra cứu của nhà cung cấp hóa đơn điện tử",
        "Tra cứu tình trạng MST: xem trạng thái hoạt động của người bán trên hóa đơn",
      ],
    },
    {
      title: "Tự nhận dạng và điền captcha",
      paragraphs: [
        "Khi trang có ô nhập mã captcha dạng ảnh, tiện ích nhận dạng mã ngay trong trình duyệt và điền sẵn vào ô. Tính năng dùng được ở cửa sổ đăng nhập và hộp thoại xác nhận trên Cổng Thuế, cũng như trên các website khác có captcha tương tự.",
        "Bạn có thể tạm dừng tự điền bất cứ lúc nào từ biểu tượng tiện ích trên thanh công cụ của Chrome.",
      ],
      image: shot("ext-captcha", "Mã captcha được tiện ích điền sẵn trong hộp thoại của Cổng Thuế"),
    },
    {
      title: "Dùng được khi chưa có tài khoản",
      paragraphs: [
        "Bạn không cần tài khoản Next Invoice để cài và dùng tiện ích. Khi chưa đăng nhập, việc tải PDF gốc giới hạn 10 lượt mỗi giờ. Đăng nhập tài khoản Next Invoice trong tiện ích để bỏ giới hạn này.",
      ],
    },
  ],
  notes: [
    "Tiện ích cần quyền đọc nội dung trang trên các website để tìm ô captcha. Ảnh captcha được nhận dạng ngay trong trình duyệt.",
    "Khi bấm PDF gốc hoặc Tra cứu tình trạng MST, thông tin của hóa đơn đang chọn được gửi tới máy chủ Next Invoice để tra cứu.",
    "Tiện ích chỉ hoạt động trên Google Chrome và các trình duyệt cài được tiện ích từ Chrome Web Store.",
  ],
  related: ["tai-hoa-don-goc", "kiem-tra-ma-so-thue"],
};
