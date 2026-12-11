import type { Metadata } from "next";
import { ToolPage, toolJsonLd } from "@/components/site/ToolPage";
import { XmlReaderTool } from "@/components/xml-viewer/XmlReaderTool";
import { SITE_URL } from "@/lib/site";

const PATH = "/doc-file-xml";
const TITLE = "Đọc file XML hóa đơn điện tử";
const DESCRIPTION =
  "Mở file XML hóa đơn điện tử để xem như một tờ hóa đơn: thông tin người bán, người mua, từng dòng hàng hóa, thuế suất và tổng tiền. File được đọc ngay trên trình duyệt, không tải lên máy chủ.";

export const metadata: Metadata = {
  title: `${TITLE} miễn phí`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

export default function XmlReaderPage() {
  return (
    <ToolPage
      title={TITLE}
      lead={DESCRIPTION}
      jsonLd={toolJsonLd(TITLE, PATH, DESCRIPTION, SITE_URL)}
      tool={<XmlReaderTool />}
      steps={[
        { title: "Chọn file XML", body: "Kéo thả hoặc chọn file .xml của hóa đơn từ máy tính." },
        { title: "Xem hóa đơn", body: "Nội dung được trình bày theo bố cục tờ hóa đơn, gồm cả mã của cơ quan thuế nếu có trong file." },
        { title: "In hoặc lưu PDF", body: "Bấm nút in, hoặc Ctrl + P, rồi chọn Lưu thành PDF trong hộp thoại in của trình duyệt." },
      ]}
      notes={[
        "File chỉ được đọc trên trình duyệt của bạn, không tải lên máy chủ.",
        "Bản xem được dựng từ dữ liệu trong file XML, không phải file PDF do nhà cung cấp phát hành. Cần bản gốc, hãy dùng công cụ Tra cứu hóa đơn gốc.",
      ]}
      feature={{
        href: "/tinh-nang/tai-hoa-don-goc",
        label: "Tải XML và PDF gốc",
        body: "Hóa đơn đồng bộ về tài khoản được lưu kèm file XML. Bạn tải XML của nhiều hóa đơn cùng lúc trong một file ZIP.",
      }}
    />
  );
}
