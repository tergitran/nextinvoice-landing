/** Copy for the FAQ and data-security pages. Each answer is checked against the product code. */

export type Faq = { q: string; a: string; link?: { href: string; label: string } };
export type FaqGroup = { title: string; items: Faq[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Bắt đầu sử dụng",
    items: [
      {
        q: "Cần chuẩn bị gì để kết nối một mã số thuế?",
        a: "Mã số thuế và mật khẩu tài khoản tra cứu của doanh nghiệp trên hoadondientu.gdt.gov.vn, là tài khoản bạn vẫn dùng để tra cứu hóa đơn trên Cổng Thuế.",
      },
      {
        q: "Tài khoản mới có được dùng thử không?",
        a: "Có. Tài khoản mới được tặng sẵn hạn mức hóa đơn để bạn đồng bộ thử với dữ liệu thật của doanh nghiệp.",
      },
      {
        q: "Có giới hạn số mã số thuế trong một tài khoản không?",
        a: "Có, tùy gói. Gói miễn phí hỗ trợ một mã số thuế. Một số gói hạn mức cho phép thêm mã số thuế không giới hạn. Với gói có giới hạn, sau khi xóa một mã số thuế, bạn cần chờ 30 ngày để dùng vị trí đó cho mã khác. Bạn có thể thêm lại chính mã vừa xóa trong thời gian chờ.",
        link: { href: "/tinh-nang/quan-ly-nhieu-ma-so-thue", label: "Quản lý nhiều mã số thuế" },
      },
      {
        q: "Có phải cài phần mềm không?",
        a: "Không. Fintra chạy trên trình duyệt. Tiện ích Chrome là tùy chọn, dành cho ai muốn thao tác ngay trên trang Cổng Thuế.",
        link: { href: "/tien-ich-chrome", label: "Tiện ích Chrome" },
      },
    ],
  },
  {
    title: "Đồng bộ hóa đơn",
    items: [
      {
        q: "Bao lâu thì hóa đơn mới xuất hiện trên Fintra?",
        a: "Khi bạn bật đồng bộ tự động, Fintra lấy hóa đơn mới theo lịch của từng mã số thuế đang hoạt động. Nếu cần sớm hơn, bạn bấm đồng bộ và chọn khoảng ngày bất kỳ.",
        link: { href: "/tinh-nang/dong-bo-hoa-don", label: "Đồng bộ hóa đơn" },
      },
      {
        q: "Hóa đơn khởi tạo từ máy tính tiền có được đồng bộ không?",
        a: "Có, cả chiều mua vào và bán ra. Khi đồng bộ, bạn đánh dấu chọn loại hóa đơn này cùng với hóa đơn điện tử thường.",
      },
      {
        q: "Tôi đổi mật khẩu trên Cổng Thuế thì sao?",
        a: "Hệ thống không đăng nhập được bằng mật khẩu cũ nên sẽ đánh dấu mã số thuế đó cần đăng nhập lại và tạm dừng lịch tự động. Bạn cập nhật mật khẩu mới, kết nối lại và kiểm tra lịch tự động.",
      },
      {
        q: "Fintra có lập, sửa hay hủy hóa đơn trên Cổng Thuế không?",
        a: "Không. Fintra chỉ dùng các chức năng tra cứu danh sách, xem chi tiết và tải file XML của hóa đơn. Hệ thống không lập, ký, gửi, điều chỉnh hay hủy hóa đơn, và không nộp tờ khai thuế.",
        link: { href: "/bao-mat-du-lieu", label: "Bảo mật dữ liệu" },
      },
    ],
  },
  {
    title: "Gói, hạn mức và dung lượng",
    items: [
      {
        q: "Tôi có thể mua thêm dung lượng riêng không?",
        a: "Có. Trong mục Gói và dung lượng, chọn Mua thêm ở phần Lưu trữ cloud để xem dung lượng, giá và thời hạn của từng gói. Dung lượng bổ sung dùng cho XML, PDF gốc và chứng từ đính kèm.",
        link: { href: "/bang-gia#cloud", label: "Xem bảng giá dung lượng" },
      },
      {
        q: "Hạn mức được tính thế nào?",
        a: "Với tài khoản dùng ví hạn mức, mỗi hóa đơn được lưu lần đầu trừ 1 hạn mức; đồng bộ lại khoảng ngày cũ không trừ thêm cho hóa đơn đã có, và lượt đồng bộ lỗi giữa chừng không trừ hạn mức. Ngoài ra hệ thống còn hỗ trợ gói không giới hạn số hóa đơn theo trần dung lượng lưu trữ.",
      },
      {
        q: "Hết hạn mức thì chuyện gì xảy ra?",
        a: "Lượt đồng bộ cần nhiều hạn mức hơn số dư sẽ không chạy, và lịch tự động của mã số thuế đó tạm dừng. Hóa đơn đã lưu vẫn xem, lọc và xuất được bình thường.",
      },
    ],
  },
  {
    title: "File gốc và bảng kê",
    items: [
      {
        q: "Khi xuất hàng loạt XML mà có hóa đơn lỗi hoặc chưa đồng bộ thì sao?",
        a: "Nếu khoảng thời gian chọn chưa đồng bộ đủ, hệ thống cảnh báo để bạn chọn đồng bộ bổ sung hoặc xuất ngay. Khi xuất ngay hoặc khi có hóa đơn không tồn tại XML gốc trên Cổng Thuế hay tải bị lỗi, file ZIP vẫn đóng gói toàn bộ XML hợp lệ và đính kèm một file Excel liệt kê rõ từng hóa đơn không tải được cùng nguyên nhân.",
        link: { href: "/tinh-nang/tai-hoa-don-goc", label: "Tải XML và PDF gốc" },
      },
      {
        q: "Vì sao một số hóa đơn không có file XML?",
        a: "Cổng Thuế không lưu hồ sơ gốc của một số hóa đơn, thường là hóa đơn máy tính tiền, xăng dầu, viễn thông và điện. Fintra ghi lại lý do Cổng Thuế trả về và vẫn cho phép xuất hàng loạt các hóa đơn còn lại.",
        link: { href: "/tinh-nang/tai-hoa-don-goc", label: "Tải XML và PDF gốc" },
      },
      {
        q: "Vì sao có hóa đơn không tải được PDF gốc?",
        a: "PDF gốc được lấy từ trang tra cứu của nhà cung cấp hóa đơn điện tử. Nếu nhà cung cấp chưa được hỗ trợ tự động, hoặc trang tra cứu của họ thay đổi hay tạm ngừng, file đó sẽ không tải được. Kết quả tải hàng loạt ghi rõ từng trường hợp kèm mã tra cứu và đường dẫn để bạn mở nhanh.",
      },
      {
        q: "File Excel có nhập thẳng vào phần mềm kế toán được không?",
        a: "Fintra cung cấp 2 mẫu chuẩn theo Cổng Thuế (20 cột và 29 cột) và cho phép tùy chỉnh thứ tự, tên cột rồi lưu thành mẫu riêng theo từng doanh nghiệp. Bạn có thể sắp xếp các cột khớp với mẫu nhập liệu của phần mềm kế toán đang dùng.",
        link: { href: "/tinh-nang/xuat-bang-ke-excel", label: "Xuất bảng kê Excel" },
      },
    ],
  },
];

export type SecuritySection = { title: string; paragraphs: string[]; points?: string[] };

export const SECURITY_SECTIONS: SecuritySection[] = [
  {
    title: "Fintra làm gì trên Cổng Thuế",
    paragraphs: [
      "Fintra đăng nhập Cổng hóa đơn điện tử bằng tài khoản tra cứu bạn cung cấp và chỉ dùng các chức năng tra cứu:",
    ],
    points: [
      "Lấy hồ sơ người nộp thuế để hiển thị tên doanh nghiệp",
      "Tra cứu danh sách hóa đơn mua vào, bán ra",
      "Xem chi tiết hàng hóa, dịch vụ của từng hóa đơn",
      "Tải file XML của hóa đơn",
    ],
  },
  {
    title: "Những việc Fintra không làm",
    paragraphs: [
      "Hệ thống không lập, ký, gửi, điều chỉnh, thay thế hay hủy hóa đơn. Hệ thống không nộp tờ khai và không thay đổi thông tin đăng ký thuế của doanh nghiệp.",
    ],
  },
  {
    title: "Mật khẩu Cổng Thuế",
    paragraphs: [
      "Mật khẩu được mã hóa trước khi lưu và chỉ dùng để đăng nhập lại Cổng Thuế khi phiên làm việc hết hạn. Mã captcha khi đăng nhập được nhận dạng bởi dịch vụ do Fintra tự vận hành.",
      "Khi bạn đổi mật khẩu trên Cổng Thuế, mật khẩu cũ đã lưu không còn đăng nhập được. Mã số thuế đó được đánh dấu cần đăng nhập lại cho đến khi bạn cập nhật.",
    ],
  },
  {
    title: "Dữ liệu hóa đơn được lưu thế nào",
    paragraphs: [
      "Dữ liệu Cổng Thuế trả về được lưu nguyên văn, tách riêng với các thông tin kỹ thuật của hệ thống, để có thể đối chiếu lại đúng như lúc tải về.",
      "File XML, PDF gốc lưu đệm và tệp chứng từ đính kèm được lưu trên kho lưu trữ đám mây Cloudflare R2. Khi bạn tải file, hệ thống cấp một đường dẫn tải có hiệu lực trong thời gian ngắn. Bạn có thể xem dung lượng đã dùng theo từng mã số thuế và xóa các file đệm trong mục Gói và dung lượng.",
      "Dữ liệu thuộc về từng tài khoản Fintra. Nếu cùng một mã số thuế được thêm ở hai tài khoản khác nhau, hai bên không xem được dữ liệu của nhau.",
    ],
  },
  {
    title: "Khi bạn xóa một mã số thuế",
    paragraphs: [
      "Hóa đơn, chi tiết hàng hóa, file XML, PDF gốc và tệp đính kèm của mã số thuế đó bị xóa khỏi cơ sở dữ liệu và kho lưu trữ. Lịch sử các lượt đồng bộ được giữ lại để đối chiếu hạn mức đã trừ.",
    ],
  },
  {
    title: "Hỗ trợ kỹ thuật",
    paragraphs: [
      "Khi cần xử lý sự cố, quản trị viên của Fintra có thể vào tài khoản của bạn ở chế độ hỗ trợ. Mỗi phiên hỗ trợ có thời hạn tối đa 60 phút và đều được ghi lại trong nhật ký hệ thống.",
    ],
  },
];
