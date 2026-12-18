import { RefreshCw } from "lucide-react";
import type { FeaturePage } from "./types";
import { shot } from "../screens";

export const dongBoHoaDon: FeaturePage = {
  slug: "dong-bo-hoa-don",
  icon: RefreshCw,
  navLabel: "Đồng bộ hóa đơn",
  navDescription: "Lấy hóa đơn mua vào, bán ra từ Cổng Thuế theo ngày bạn chọn hoặc tự động mỗi đêm",
  metaTitle: "Đồng bộ hóa đơn điện tử từ Cổng Thuế",
  metaDescription:
    "Đồng bộ hóa đơn mua vào, bán ra, gồm cả hóa đơn khởi tạo từ máy tính tiền, từ hoadondientu.gdt.gov.vn. Chọn khoảng ngày, theo dõi tiến độ và tự động đồng bộ mỗi đêm.",
  heading: "Đồng bộ hóa đơn từ Cổng Thuế, theo yêu cầu hoặc tự động mỗi đêm",
  lead:
    "Thêm mã số thuế một lần. Fintra đăng nhập Cổng hóa đơn điện tử, lấy hóa đơn theo khoảng ngày bạn chọn, rồi mỗi đêm tự lấy tiếp những hóa đơn mới phát sinh.",
  heroImage: shot("sync-dialog", "Hộp thoại chọn khoảng ngày và loại hóa đơn cần đồng bộ"),
  blocks: [
    {
      title: "Bốn loại hóa đơn, chọn trong một lần",
      paragraphs: [
        "Trên Cổng Thuế, hóa đơn mua vào, bán ra và hóa đơn khởi tạo từ máy tính tiền nằm ở các mục tra cứu khác nhau. Fintra gom lại thành bốn ô đánh dấu, bạn chọn loại nào thì lấy loại đó.",
      ],
      points: [
        "Mua vào, hóa đơn điện tử thường",
        "Mua vào, hóa đơn khởi tạo từ máy tính tiền",
        "Bán ra, hóa đơn điện tử thường",
        "Bán ra, hóa đơn khởi tạo từ máy tính tiền",
      ],
    },
    {
      title: "Theo dõi độ phủ đồng bộ, chỉ lấy khoảng ngày còn thiếu",
      paragraphs: [
        "Mặc định là 7 ngày gần nhất. Bạn có thể chọn nhanh theo tháng, quý, nửa năm hoặc nhập ngày bắt đầu và kết thúc. Hệ thống ghi nhận các khoảng ngày đã đồng bộ theo từng tháng và từng loại hóa đơn.",
        "Khi đồng bộ lại một khoảng thời gian rộng, Fintra tự bỏ qua những giai đoạn đã đồng bộ đủ trước đó và chỉ quét phần còn thiếu cùng cửa sổ 7 ngày gần nhất để đón hóa đơn gửi chậm. Lượt đồng bộ chạy ngầm trên máy chủ với thanh tiến độ theo từng tháng.",
      ],
    },
    {
      title: "Tự động đồng bộ mỗi đêm",
      paragraphs: [
        "Mỗi đêm, hệ thống lần lượt đồng bộ các mã số thuế, lấy hóa đơn từ đầu ngày hôm trước đến thời điểm chạy. Sáng ra, hóa đơn của ngày hôm qua đã có trong danh sách.",
        "Nếu Cổng Thuế báo sai mật khẩu, hoặc tài khoản đã hết hạn mức hóa đơn, lịch tự động của mã số thuế đó được tạm dừng để không chạy lỗi lặp lại mỗi đêm.",
      ],
    },
    {
      title: "Chi tiết hàng hóa và file XML được nạp độc lập, tự ưu tiên khi xuất",
      paragraphs: [
        "Danh sách trên Cổng Thuế chỉ có thông tin tổng của hóa đơn. Sau khi lưu, hệ thống tách riêng tiến trình lấy chi tiết hàng hóa và tải file XML gốc về lưu trữ.",
        "Khi bạn xuất bảng kê chi tiết hoặc tải XML mà vẫn còn hóa đơn đang chờ nạp, Fintra tự ưu tiên xử lý ngay các hóa đơn đó kèm thanh tiến độ trực tiếp. Hóa đơn lỗi tạm thời có thể bấm Thử lại hàng loạt trong một lần.",
      ],
      points: ["Chờ đồng bộ chi tiết", "Chờ đồng bộ XML", "Đã hoàn tất", "Cần thử lại"],
    },
    {
      title: "Lịch sử từng lượt và cách trừ hạn mức",
      paragraphs: [
        "Mỗi lượt đồng bộ được ghi lại gồm khoảng ngày, loại hóa đơn, kết quả, số hóa đơn tìm thấy, số hóa đơn mới và hạn mức đã trừ. Lượt bị lỗi có thể chạy lại đúng với khoảng ngày và loại hóa đơn đã chọn.",
        "Hạn mức chỉ bị trừ cho hóa đơn được lưu lần đầu. Đồng bộ lại một khoảng ngày cũ không trừ thêm cho những hóa đơn đã có. Nếu lượt đồng bộ dừng giữa chừng vì lỗi hoặc không đủ hạn mức, hệ thống không lưu hóa đơn nào của lượt đó và không trừ hạn mức.",
      ],
      image: shot("sync-history", "Bảng lịch sử đồng bộ với số hóa đơn tìm thấy, số hóa đơn mới và hạn mức đã trừ"),
    },
  ],
  notes: [
    "Bạn cần mã số thuế và mật khẩu tài khoản tra cứu của doanh nghiệp trên hoadondientu.gdt.gov.vn.",
    "Mã captcha khi đăng nhập Cổng Thuế được hệ thống tự nhận dạng. Nếu không nhận dạng được, bạn nhập captcha một lần trên màn hình.",
    "Mỗi mã số thuế chỉ chạy một lượt đồng bộ tại một thời điểm.",
    "Tốc độ đồng bộ phụ thuộc vào Cổng Thuế. Khi Cổng Thuế quá tải hoặc bảo trì, lượt đồng bộ có thể lỗi và cần chạy lại.",
  ],
  related: ["tai-hoa-don-goc", "xuat-bang-ke-excel"],
};
