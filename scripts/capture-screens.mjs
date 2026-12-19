/**
 * Run node scripts/capture-screens.mjs [name ...] after screenshot-demo-data.mjs.
 * Requires local frontend on :3000 and backend on DEMO_API_PORT (default :3001).
 */
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { mockBatchDownload } from "./demo-pdf.mjs";
import { DEMO_EMAIL, DEMO_PASSWORD } from "./demo-account.mjs";

const require = createRequire(resolve(import.meta.dirname, "../../backend/package.json"));
const puppeteer = require("puppeteer");
const sharp = require("sharp");

const APP = "http://localhost:3000";
const demoPort = process.env.DEMO_API_PORT || "3001";
const OUT = resolve(import.meta.dirname, "../public/screens");
const DEMO_COMPANY = "AN PHÁT";
/** Fictional lookup results for the demo suppliers seeded by screenshot-demo-data.mjs. */
const DEMO_LOOKUP = [
  ["0310000011", "CÔNG TY TNHH VẬT TƯ MẪU HÒA BÌNH", "Đang hoạt động (đã được cấp GCN ĐKT)"],
  ["0310000012", "CÔNG TY CỔ PHẦN THIẾT BỊ MẪU NAM VIỆT", "Đang hoạt động (đã được cấp GCN ĐKT)"],
  ["0310000013", "CÔNG TY TNHH VĂN PHÒNG PHẨM MẪU TÂN TIẾN", "Đang hoạt động (đã được cấp GCN ĐKT)"],
  ["0310000014", "CÔNG TY TNHH VẬN TẢI MẪU PHƯƠNG ĐÔNG", "Tạm ngừng kinh doanh có thời hạn"],
  ["0310000015", "CÔNG TY CỔ PHẦN DỊCH VỤ MẪU ĐẠI DƯƠNG", "Đang hoạt động (đã được cấp GCN ĐKT)"],
].map(([taxCode, name, status]) => ({
  taxCode, name, status,
  address: "Địa chỉ mẫu, Quận 1, TP. Hồ Chí Minh",
  taxDepartment: "Thuế TP. Hồ Chí Minh",
  representative: "NGUYỄN VĂN MẪU",
  phone: null,
  sourceUpdatedAt: "2026-12-10 08:00:00",
  isSuccess: true, fromCache: false, error: null,
}));

const CORS = {
  "access-control-allow-origin": APP,
  "access-control-allow-credentials": "true",
  "access-control-allow-headers": "authorization, content-type",
  "access-control-allow-methods": "GET, POST, OPTIONS",
};

/** Use fictional suppliers and local PDF responses only during the batch demo. */
function mockResponse(req, demoPdf) {
  const url = req.url();
  const batch = mockBatchDownload(req, { demoPdf, suppliers: DEMO_LOOKUP, headers: CORS });
  if (batch) return batch;
  const mocked = url.includes("/health-check") || url.includes("/tools/tax-status/stream");
  if (!mocked) return null;
  if (req.method() === "OPTIONS") return { status: 204, headers: CORS, body: "" };
  if (url.includes("/health-check")) {
    const up = { status: "UP", checkedAt: new Date().toISOString() };
    return { status: 200, headers: CORS, contentType: "application/json", body: JSON.stringify({ overallStatus: "HEALTHY", standardInvoice: up, posInvoice: up, cached: false }) };
  }
  const events = DEMO_LOOKUP.map((item, i) => ({ type: "progress", item, processed: i + 1, successCount: i + 1, failCount: 0 }));
  events.push({ type: "complete" });
  return { status: 200, headers: CORS, contentType: "text/event-stream", body: events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join("") };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function clickText(page, text, selector = "button, a, [role=option], [role=menuitem], label") {
  const handle = await page.waitForFunction(
    (sel, t) => [...document.querySelectorAll(sel)].find((el) => el.textContent?.includes(t) && el.offsetParent !== null),
    { timeout: 15000 },
    selector,
    text,
  );
  await handle.asElement().click();
}

async function selectDemoCompany(page) {
  const current = await page.$eval("[role=combobox]", (el) => el.textContent ?? "");
  if (current.includes(DEMO_COMPANY)) return;
  await page.click("[role=combobox]");
  await clickText(page, DEMO_COMPANY, "[role=option], [role=menuitem], button, li");
  await sleep(1500);
}

/**
 * Region of the 1440x900 viewport to keep for each shot (CSS pixels); the sidebar is cropped out.
 * A `selector` clip crops to that element's box plus `pad`.
 */
const CLIPS = {
  dashboard: { x: 250, y: 0, width: 1190, height: 720 },
  "invoice-list": { x: 250, y: 60, width: 1190, height: 700 },
  "original-pdf": { selector: "[role=dialog]", pad: 12 },
  "xml-export": { selector: "[role=dialog]", pad: 12 },
  storage: { x: 250, y: 60, width: 1190, height: 500 },
  "invoice-detail": { selector: "[role=dialog]", pad: 10 },
  "sync-dialog": { selector: "[role=dialog]", pad: 24 },
  "tax-accounts": { x: 250, y: 60, width: 1190, height: 420 },
  "sync-history": { x: 250, y: 60, width: 1190, height: 700 },
  "tax-status": { x: 250, y: 190, width: 1190, height: 710 },
  "sales-list": { x: 250, y: 60, width: 1190, height: 700 },
  "account-switcher": { x: 250, y: 0, width: 760, height: 330 },
};
const SCALE = 2;

async function resolveClip(page, clip) {
  if (!clip.selector) return clip;
  await sleep(600); // let open animations finish
  const box = await (await page.$(clip.selector)).boundingBox();
  const r = (n) => Math.round(n);
  return { x: r(box.x - clip.pad), y: r(box.y - clip.pad), width: r(box.width + clip.pad * 2), height: r(box.height + clip.pad * 2) };
}

async function continueExport(page) {
  await page.waitForSelector("[role=dialog]");
  if (await page.evaluate(() => document.body.innerText.includes("Vẫn tiếp tục xuất"))) {
    await clickText(page, "Vẫn tiếp tục xuất");
  }
  await sleep(1800);
}

const SHOTS = {
  async dashboard(page) {
    await page.goto(`${APP}/dashboard`, { waitUntil: "networkidle2" });
    await selectDemoCompany(page);
    await clickText(page, "Năm nay");
    await page.waitForFunction(() => [...document.querySelectorAll(".recharts-bar-rectangle path")]
      .some((bar) => bar.getBoundingClientRect().height > 30));
    await sleep(3000);
    await page.waitForFunction(() => document.querySelectorAll(".recharts-bar-rectangle path").length >= 10);
  },
  async "invoice-list"(page) {
    await page.goto(`${APP}/invoices/purchase`, { waitUntil: "networkidle0" });
    await selectDemoCompany(page);
    await sleep(2000);
  },
  async "original-pdf"(page) {
    await SHOTS["invoice-list"](page);
    await clickText(page, "Tải PDF gốc");
    await continueExport(page);
    await clickText(page, "Bắt đầu tải (27 HĐ)");
    await page.waitForFunction(() => {
      const text = document.querySelector("[role=dialog]")?.innerText ?? "";
      return text.includes("Đã hoàn tất") && text.includes("100%") && !text.includes("Thất bại");
    });
    await sleep(5000);
  },
  async "xml-export"(page) {
    await SHOTS["invoice-list"](page);
    await clickText(page, "Thao tác khác");
    await clickText(page, "Tải XML");
    await page.waitForSelector("[role=dialog]");
  },
  async storage(page) {
    await page.goto(`${APP}/storage`, { waitUntil: "networkidle2" });
    await sleep(2000);
  },
  async "invoice-detail"(page) {
    await SHOTS["invoice-list"](page);
    await page.click("tbody tr:first-child td:last-child button");
    await sleep(2500);
  },
  async "sync-dialog"(page) {
    await page.goto(`${APP}/dashboard`, { waitUntil: "networkidle2" });
    await selectDemoCompany(page);
    await clickText(page, "Đồng bộ Hóa đơn");
    await sleep(1200);
  },
  async "tax-accounts"(page) {
    await page.goto(`${APP}/tax-accounts`, { waitUntil: "networkidle2" });
    await sleep(1500);
  },
  async "sync-history"(page) {
    await page.goto(`${APP}/tax-accounts`, { waitUntil: "networkidle2" });
    await clickText(page, "Lịch sử đồng bộ", "button, [role=tab]");
    await sleep(2000);
  },
  async "sales-list"(page) {
    await page.goto(`${APP}/invoices/sales`, { waitUntil: "networkidle0" });
    await selectDemoCompany(page);
    await sleep(2000);
  },
  async "account-switcher"(page) {
    await page.goto(`${APP}/dashboard`, { waitUntil: "networkidle2" });
    await selectDemoCompany(page);
    await page.click("[role=combobox]");
    await sleep(1000);
  },
  async "tax-status"(page) {
    await page.goto(`${APP}/tools/tax-status`, { waitUntil: "networkidle2" });
    await selectDemoCompany(page);
    await page.type("#tax-status-codes", DEMO_LOOKUP.map((r) => r.taxCode).join("\n"));
    await clickText(page, "Tra cứu 5 MST", "button");
    await sleep(6000); // let the completion toast disappear
  },
};

async function main() {
  const only = process.argv.slice(2);
  const manifestPath = resolve(import.meta.dirname, "../src/content/screens.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({ headless: true, defaultViewport: { width: 1440, height: 900, deviceScaleFactor: SCALE } });
  const page = await browser.newPage();
  const demoPdf = await page.pdf();
  await browser.defaultBrowserContext().setDownloadBehavior({ policy: "deny" });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  // Hide the Next.js dev indicator; see mockResponse for the requests answered locally.
  await page.evaluateOnNewDocument(() => {
    document.addEventListener("DOMContentLoaded", () => {
      const style = document.createElement("style");
      style.textContent = "nextjs-portal{display:none!important}";
      document.head.append(style);
    });
  });
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const mock = mockResponse(req, demoPdf);
    if (mock) return req.respond(mock);
    const url = new URL(req.url());
    if (url.pathname.startsWith("/api/")) {
      return req.continue({ url: `http://localhost:${demoPort}${url.pathname}${url.search}` });
    }
    return req.continue();
  });
  await page.goto(`${APP}/login`, { waitUntil: "networkidle2" });
  await page.type("input[type=email]", DEMO_EMAIL);
  await page.type("input[type=password]", DEMO_PASSWORD);
  await page.click("button[type=submit]");
  await page.waitForFunction(() => location.pathname !== "/login");

  for (const [name, run] of Object.entries(SHOTS)) {
    if (only.length && !only.includes(name)) continue;
    try {
      await run(page);
      const clip = await resolveClip(page, CLIPS[name]);
      const png = await page.screenshot({ type: "png" });
      const region = { left: clip.x * SCALE, top: clip.y * SCALE, width: clip.width * SCALE, height: clip.height * SCALE };
      const image = await sharp(png).extract(region).webp({ quality: 86 }).toBuffer();
      writeFileSync(resolve(OUT, `${name}.webp`), image);
      const version = createHash("sha256").update(image).digest("hex").slice(0, 10);
      manifest[name] = { width: region.width, height: region.height, version };
      console.log(`ok   ${name}`);
    } catch (error) {
      process.exitCode = 1;
      console.log(`FAIL ${name}: ${error.message}`);
    }
    await page.keyboard.press("Escape");
  }
  await browser.close();
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
}

main();
