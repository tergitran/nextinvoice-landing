import { formatVndCurrency } from "@/lib/utils";

// Public package fields from backend/src/quota/config. The authenticated endpoint also returns payment settings.
const quota = [
  { invoices: 2500, accounts: 3, storage: "300 MB", price: 149000 },
  { invoices: 5000, accounts: 10, storage: "500 MB", price: 299000 },
  { invoices: 10000, accounts: null, storage: "1 GB", price: 490000 },
  { invoices: 30000, accounts: null, storage: "2 GB", price: 990000 },
  { invoices: 100000, accounts: null, storage: "5 GB", price: 2490000 },
];

const annual = [
  { name: "Doanh nghiệp nội bộ", accounts: 1, storage: "500 MB", multi: true, year: 490000, threeYears: 790000 },
  { name: "Kế toán dịch vụ khởi đầu", accounts: 5, storage: "1 GB", multi: false, year: 690000, threeYears: 1190000 },
  { name: "Kế toán dịch vụ tiêu chuẩn", accounts: 15, storage: "2 GB", multi: false, year: 1190000, threeYears: 1890000 },
  { name: "Đại lý thuế", accounts: 50, storage: "3 GB", multi: true, year: 1790000, threeYears: 2490000 },
  { name: "Đại lý lớn", accounts: 150, storage: "5 GB", multi: true, year: 2290000, threeYears: 3290000 },
];

const cloud = [
  { storage: "5 GB", year: 149000, threeYears: 290000 },
  { storage: "20 GB", year: 349000, threeYears: 690000 },
  { storage: "50 GB", year: 690000, threeYears: 1290000 },
  { storage: "100 GB", year: 1190000, threeYears: 2190000 },
];

export const pricing = [
  {
    id: "han-muc",
    label: "Theo hạn mức",
    title: "Gói theo hạn mức hóa đơn",
    description: "Hạn mức dùng chung cho các mã số thuế (MST) và không hết hạn. Mỗi hóa đơn chỉ tính một lần khi lưu lần đầu. Các gói đều hỗ trợ nhiều phiên đăng nhập.",
    columns: ["Số hóa đơn", "Giá gói"],
    rows: quota.map((plan) => ({
      name: formatVndCurrency(plan.invoices),
      details: [plan.accounts ? `Tối đa ${plan.accounts} MST` : "Không giới hạn MST", plan.storage],
      prices: [plan.price],
    })),
  },
  {
    id: "theo-nam",
    label: "Theo năm",
    title: "Gói không giới hạn số hóa đơn",
    description: "Chọn gói theo số MST cần quản lý, dung lượng lưu trữ và số phiên đăng nhập đồng thời. Giá bên dưới áp dụng cho toàn bộ kỳ hạn.",
    columns: ["Gói", "1 năm", "3 năm"],
    rows: annual.map((plan) => ({
      name: plan.name,
      details: [`${plan.accounts} MST`, plan.storage, plan.multi ? "Nhiều phiên" : "1 phiên"],
      prices: [plan.year, plan.threeYears],
    })),
  },
  {
    id: "cloud",
    label: "Lưu trữ Cloud",
    title: "Dung lượng Cloud bổ sung",
    description: "Mua thêm chỗ lưu XML, PDF gốc và chứng từ đính kèm cho tài khoản đang dùng.",
    columns: ["Dung lượng", "1 năm", "3 năm"],
    rows: cloud.map((plan) => ({
      name: plan.storage,
      details: [],
      prices: [plan.year, plan.threeYears],
    })),
  },
];
