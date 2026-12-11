import type { Metadata } from "next";
import { FeatureArticle } from "@/components/site/FeatureArticle";
import { buttonClass } from "@/components/site/button-styles";
import { CHROME_STORE_URL, chromeExtension } from "@/content/chrome-extension";

export const metadata: Metadata = {
  title: chromeExtension.metaTitle,
  description: chromeExtension.metaDescription,
  alternates: { canonical: "/tien-ich-chrome" },
};

function InstallButton() {
  return (
    <a
      href={CHROME_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass("primary")}
    >
      Cài từ Chrome Web Store
    </a>
  );
}

export default function ChromeExtensionPage() {
  return (
    <FeatureArticle
      page={chromeExtension}
      actions={<InstallButton />}
      cta={{
        title: "Cài tiện ích và mở trang tra cứu của Cổng Thuế",
        lead: "Thanh công cụ Next Invoice xuất hiện ngay trên bảng kết quả tra cứu hóa đơn.",
        action: <InstallButton />,
      }}
    />
  );
}
