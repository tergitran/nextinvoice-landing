import { APP_URL, LOGIN_URL, REGISTER_URL } from "@/lib/constants";

export const SITE_URL = "https://nextinvoice.pro.vn";

/**
 * Contact details shown in the footer and contact buttons.
 * Leave a field null until the business confirms it; null fields are not rendered.
 */
export const CONTACT: {
  legalName: string | null;
  taxCode: string | null;
  address: string | null;
  hotline: string | null;
  email: string | null;
  zaloUrl: string | null;
} = {
  legalName: null,
  taxCode: null,
  address: null,
  hotline: null,
  email: null,
  zaloUrl: null,
};

export const ACCOUNT_LINKS = {
  app: APP_URL,
  login: LOGIN_URL,
  register: REGISTER_URL,
};

export type NavItem = {
  href: string;
  label: string;
  description: string;
};

export const SUPPORT_NAV: NavItem[] = [
  {
    href: "/cau-hoi-thuong-gap",
    label: "Câu hỏi thường gặp",
    description: "Kết nối, đồng bộ, hạn mức và file tải về",
  },
  {
    href: "/bao-mat-du-lieu",
    label: "Bảo mật dữ liệu",
    description: "Next Invoice làm gì với tài khoản Cổng Thuế của bạn",
  },
];

/** Free public tools. Each is its own page; menu and footer both link here. */
export const TOOL_NAV: NavItem[] = [
  {
    href: "/tra-cuu-ma-so-thue",
    label: "Tra cứu mã số thuế",
    description: "Tối đa 50 mã số thuế mỗi lần, xuất Excel",
  },
  {
    href: "/doc-file-xml",
    label: "Đọc file XML hóa đơn",
    description: "Xem và in hóa đơn từ file XML",
  },
  {
    href: "/tra-cuu-hoa-don-goc",
    label: "Tra cứu hóa đơn gốc",
    description: "Lấy PDF gốc từ file XML hoặc mã tra cứu",
  },
];
