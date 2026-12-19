/**
 * Seeds a fictional demo account into the LOCAL backend database so the web app can be
 * screenshotted for the landing page without exposing customer data.
 *
 * Usage (from landing-page/):  node scripts/screenshot-demo-data.mjs [--remove]
 * Login afterwards at http://localhost:3000/login with the credentials in demo-account.mjs.
 *
 * Use an isolated local database with PDF prefetch disabled. All companies are fictional.
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { DEMO_EMAIL, DEMO_PASSWORD } from "./demo-account.mjs";

const BACKEND = resolve(import.meta.dirname, "../../backend");
const require = createRequire(resolve(BACKEND, "package.json"));

for (const line of readFileSync(resolve(BACKEND, ".env"), "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}

const dbHost = new URL(process.env.DATABASE_URL).hostname;
if (!["localhost", "127.0.0.1"].includes(dbHost)) {
  throw new Error(`Refusing to seed demo data into non-local database host: ${dbHost}`);
}

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();


const COMPANIES = [
  { mst: "0300000001", name: "CÔNG TY TNHH DỮ LIỆU MẪU AN PHÁT" },
  { mst: "0300000002", name: "CÔNG TY CỔ PHẦN DỮ LIỆU MẪU BÌNH MINH" },
  { mst: "0300000003", name: "CÔNG TY TNHH DỮ LIỆU MẪU CÁT TƯỜNG" },
];

// Provider tax codes are public; seller and buyer companies are fictional.
const PROVIDERS = ["0100109106", "0100684378", "0101243150", "0101360697", "0105987432"];
const SELLERS = [
  ["0310000011", "CÔNG TY TNHH VẬT TƯ MẪU HÒA BÌNH"],
  ["0310000012", "CÔNG TY CỔ PHẦN THIẾT BỊ MẪU NAM VIỆT"],
  ["0310000013", "CÔNG TY TNHH VĂN PHÒNG PHẨM MẪU TÂN TIẾN"],
  ["0310000014", "CÔNG TY TNHH VẬN TẢI MẪU PHƯƠNG ĐÔNG"],
  ["0310000015", "CÔNG TY CỔ PHẦN DỊCH VỤ MẪU ĐẠI DƯƠNG"],
];
const BUYERS = [
  ["0320000021", "CÔNG TY TNHH KHÁCH HÀNG MẪU MINH KHANG"],
  ["0320000022", "CÔNG TY CỔ PHẦN KHÁCH HÀNG MẪU THÀNH ĐẠT"],
  ["0320000023", "CÔNG TY TNHH KHÁCH HÀNG MẪU HƯNG THỊNH"],
];
const GOODS = [
  ["Giấy in A4 Double A 70gsm", "Ram", 68000],
  ["Mực in laser HP 107A", "Hộp", 520000],
  ["Dịch vụ vận chuyển hàng hóa nội địa", "Chuyến", 2500000],
  ["Bàn làm việc gỗ công nghiệp 1m2", "Cái", 1850000],
  ["Phí bảo trì phần mềm tháng", "Tháng", 1200000],
  ["Thép tấm SS400 dày 5mm", "Kg", 18500],
];

let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

async function removeDemo() {
  await prisma.user.deleteMany({ where: { email: DEMO_EMAIL } });
}

async function main() {
  await removeDemo();
  if (process.argv.includes("--remove")) return console.log("Demo account removed.");

  const user = await prisma.user.create({
    data: {
      email: DEMO_EMAIL,
      fullName: "Kế toán Demo",
      maxTaxAccounts: 10,
      storageLimitMb: 500,
      planEntitlements: {
        create: { packageCode: "QUOTA_5K", orderKind: "QUOTA_PACK", maxTaxAccounts: 10, allowMultiSession: true },
      },
      storageGrants: {
        create: { packageCode: "QUOTA_5K", source: "QUOTA_PACKAGE", storageMb: 500 },
      },
      passwordHash: await bcrypt.hash(DEMO_PASSWORD, 12),
      quotaWallet: { create: { balance: 8420 } },
    },
  });

  const now = new Date();
  let invoiceNo = 1000;
  for (const [ci, company] of COMPANIES.entries()) {
    const account = await prisma.taxAccount.create({
      data: {
        userId: user.id,
        mst: company.mst,
        companyName: company.name,
        passwordEncrypt: "demo-not-a-real-password",
        autoSync: false,
        credentialsRejectedAt: ci === 2 ? now : null,
        // Placeholder so the UI shows the account as connected; never valid on the tax portal.
        token: ci === 2 ? null : "demo-token-not-valid",
        tokenExpiresAt: ci === 2 ? null : new Date(now.getTime() + 30 * 86400000),
      },
    });

    const count = ci === 0 ? 140 : 40;
    for (let i = 0; i < count; i++) {
      const billType = rand() < 0.6 ? "PURCHASE" : "SALES";
      const [sellerMst, sellerName] = billType === "PURCHASE" ? pick(SELLERS) : [company.mst, company.name];
      const [buyerMst, buyerName] = billType === "PURCHASE" ? [company.mst, company.name] : pick(BUYERS);
      const age = Math.floor(rand() * (i < 36 ? now.getDate() : 180));
      const date = new Date(now.getTime() - age * 86400000);
      const items = Array.from({ length: 1 + Math.floor(rand() * 3) }, (_, k) => {
        const [ten, dvt, price] = pick(GOODS);
        const qty = 1 + Math.floor(rand() * 20);
        return { stt: k + 1, ten, dvt, slung: qty, dgia: price, thtien: qty * price, tsuat: "8%", tthue: Math.round(qty * price * 0.08) };
      });
      const pre = items.reduce((s, it) => s + it.thtien, 0);
      const tax = items.reduce((s, it) => s + it.tthue, 0);
      const shdon = String(++invoiceNo);
      const tthai = rand() < 0.9 ? "1" : pick(["2", "3", "6"]);
      const ttxly = billType === "PURCHASE" ? pick(["5", "5", "5", "6", "8"]) : "5";
      const noXml = i % 8 === 0;
      await prisma.invoice.create({
        data: {
          taxAccountId: account.id,
          billType,
          nbmst: sellerMst,
          nbten: sellerName,
          nmdmst: buyerMst,
          nmten: buyerName,
          khmshdon: "1",
          khhdon: "C26TMA",
          shdon,
          tdlap: date,
          tthai,
          ttxly,
          tgtcthue: pre,
          tgtthue: tax,
          tgtttbso: pre + tax,
          msttcgp: pick(PROVIDERS),
          detailStatus: "COMPLETED",
          xmlStatus: noXml ? "UNAVAILABLE" : "STORED",
          xmlBytes: noXml ? null : 24000,
          pdfStatus: i % 3 ? "STORED" : null,
          pdfBytes: i % 3 ? 340000 : null,
          rawJson: { nbmst: sellerMst, nbten: sellerName, nmmst: buyerMst, nmten: buyerName, khmshdon: 1, khhdon: "C26TMA", shdon: Number(shdon), tdlap: date.toISOString(), tthai: Number(tthai), ttxly: Number(ttxly), tgtcthue: pre, tgtthue: tax, tgtttbso: pre + tax, dvtte: "VND" },
          xmlUrl: noXml ? null : `demo/${company.mst}/${shdon}.xml`,
          syncMetadata: noXml ? { demo: true, isNoXml: true, noXmlReason: "Không tồn tại hồ sơ gốc của hóa đơn" } : { demo: true },
          searchContent: [shdon, sellerMst, sellerName, buyerMst, buyerName, ...items.map((it) => it.ten)].join(" ").toLowerCase(),
          items: { create: items },
        },
      });
    }

    const xmlFiles = count - Math.ceil(count / 8);
    const pdfFiles = count - Math.ceil(count / 3);
    await prisma.storageUsage.createMany({
      data: [
        { taxAccountId: account.id, kind: "XML", files: xmlFiles, bytes: xmlFiles * 24000 },
        { taxAccountId: account.id, kind: "PDF", files: pdfFiles, bytes: pdfFiles * 340000 },
      ],
    });

    for (let d = 0; d < 6; d++) {
      const day = new Date(now.getTime() - d * 86400000);
      await prisma.syncLog.create({
        data: {
          taxAccountId: account.id,
          userId: user.id,
          mst: company.mst,
          companyName: company.name,
          billType: d % 2 ? "SALES" : "PURCHASE",
          fromDate: new Date(day.getTime() - 86400000),
          toDate: day,
          status: ci === 2 && d === 0 ? "FAILED" : "SUCCESS",
          totalFetched: ci === 2 && d === 0 ? 0 : 3 + d,
          totalSaved: ci === 2 && d === 0 ? 0 : 2 + (d % 3),
          creditsDeducted: ci === 2 && d === 0 ? 0 : 2 + (d % 3),
          errorMessage: ci === 2 && d === 0 ? "Sai mật khẩu Cổng Thuế" : null,
          createdAt: day,
        },
      });
    }
  }
  console.log(`Demo account ready: ${DEMO_EMAIL}`);
}

main().finally(() => prisma.$disconnect());
