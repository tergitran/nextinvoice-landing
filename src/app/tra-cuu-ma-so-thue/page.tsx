import type { Metadata } from "next";
import { ToolPage, toolJsonLd } from "@/components/site/ToolPage";
import { TaxLookupTool } from "@/components/tax-lookup/TaxLookupTool";
import { SITE_URL } from "@/lib/site";

const PATH = "/tra-cuu-ma-so-thue";
const TITLE = "Tra cứu tình trạng mã số thuế hàng loạt";
const DESCRIPTION =
  "Dán tối đa 50 mã số thuế để xem tên người nộp thuế, trạng thái hoạt động, cơ quan thuế quản lý và địa chỉ, rồi xuất kết quả ra Excel. Miễn phí, không cần tài khoản.";

export const metadata: Metadata = {
  title: `${TITLE} miễn phí`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

export default function TaxLookupPage() {
  return (
    <ToolPage
      title={TITLE}
      lead={DESCRIPTION}
      jsonLd={toolJsonLd(TITLE, PATH, DESCRIPTION, SITE_URL)}
      tool={<TaxLookupTool />}
      steps={[
        { title: "Dán danh sách mã số thuế", body: "Phân cách bằng dấu phẩy, khoảng trắng hoặc mỗi mã một dòng. Mã trùng được bỏ bớt, mã sai định dạng được liệt kê riêng." },
        { title: "Bấm tra cứu", body: "Kết quả hiện dần theo từng mã. Bạn lọc được theo nhóm trạng thái và tìm trong kết quả." },
        { title: "Xuất Excel", body: "Tải bảng kết quả về để lưu cùng hồ sơ hoặc gửi cho người phụ trách." },
      ]}
      notes={[
        "Mỗi lượt tra cứu tối đa 50 mã số thuế, và có giới hạn số lượt mỗi phút.",
        "Kết quả được lấy từ Cổng Thuế trước, sau đó mới tới các nguồn tra cứu khác. Mã đã tra trong 24 giờ gần nhất có thể trả về kết quả đã lưu.",
        "Công cụ cho biết tình trạng đăng ký thuế của người nộp thuế, không thay cho việc kiểm tra tính hợp lệ của từng hóa đơn.",
      ]}
      feature={{
        href: "/tinh-nang/kiem-tra-ma-so-thue",
        label: "Kiểm tra mã số thuế",
        body: "Khi đăng nhập, mỗi lượt tra cứu được tối đa 500 mã số thuế.",
      }}
    />
  );
}
