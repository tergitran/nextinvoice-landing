import type { Metadata } from "next";
import { OriginalInvoiceTool } from "@/components/original-invoice/OriginalInvoiceTool";
import { ToolPage, toolJsonLd } from "@/components/site/ToolPage";
import { SITE_URL } from "@/lib/site";

const PATH = "/tra-cuu-hoa-don-goc";
const TITLE = "Tra cứu hóa đơn gốc từ file XML";
const DESCRIPTION =
  "Chọn file XML của một hóa đơn, Next Invoice tìm trang tra cứu của nhà cung cấp hóa đơn điện tử và tải về file PDF bản gốc. Miễn phí, không cần tài khoản.";

export const metadata: Metadata = {
  title: `${TITLE} miễn phí`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

export default function OriginalInvoiceLookupPage() {
  return (
    <ToolPage
      title={TITLE}
      lead={DESCRIPTION}
      jsonLd={toolJsonLd(TITLE, PATH, DESCRIPTION, SITE_URL)}
      tool={<OriginalInvoiceTool />}
      steps={[
        { title: "Chọn file XML", body: "Kéo thả hoặc chọn file .xml của hóa đơn: file người bán gửi qua email, hoặc file tải từ Cổng Thuế." },
        { title: "Chờ tra cứu", body: "Hệ thống đọc mã số thuế người bán, mã tra cứu trong file và nhận diện nhà cung cấp hóa đơn điện tử." },
        { title: "Xem và tải PDF", body: "Khi lấy được bản gốc, bạn xem ngay trên trang và tải file PDF về máy." },
      ]}
      notes={[
        "Mỗi giờ được tra cứu 10 hóa đơn khi chưa đăng nhập.",
        "Nội dung file XML được gửi tới máy chủ Next Invoice để tìm trang tra cứu của nhà cung cấp.",
        "Nếu nhà cung cấp chưa được hỗ trợ hoặc trang tra cứu của họ không phản hồi, công cụ hiển thị bản thể hiện dựng từ file XML để bạn xem và in.",
      ]}
      feature={{
        href: "/tinh-nang/tai-hoa-don-goc",
        label: "Tải XML và PDF gốc",
        body: "Với hóa đơn đã đồng bộ, bạn chọn nhiều hóa đơn và tải PDF gốc của tất cả trong một file ZIP.",
      }}
    />
  );
}
