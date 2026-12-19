/** Simulate a completed batch locally without calling any invoice provider. */
export function mockBatchDownload(req, { demoPdf, suppliers, headers }) {
  const url = req.url();
  if (url.includes("activityAction=EXPORT_ORIGINAL_PDF") || url.includes("/original-pdf?")) {
    if (req.method() === "OPTIONS") return { status: 204, headers, body: "" };
    if (url.includes("/original-pdf?")) {
      return { status: 200, headers, contentType: "application/pdf", body: demoPdf };
    }
    const invoices = Array.from({ length: 28 }, (_, index) => {
      const supplier = suppliers[index % suppliers.length];
      return {
        id: `demo-${index}`, nbmst: supplier.taxCode, nbten: supplier.name,
        shdon: String(1001 + index), khhdon: "C26TMA", khmshdon: "1",
        tdlap: new Date().toISOString(), supportsOriginalPdf: index !== 27,
      };
    });
    return { status: 200, headers, contentType: "application/json", body: JSON.stringify(invoices) };
  }
  return null;
}
