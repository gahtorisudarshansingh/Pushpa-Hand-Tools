/**
 * Triggers direct download of the official 29-page Pushpa Hand Tools
 * 75-SKU Technical Guide PDF stored in /public/assets/aistudio/,
 * plus provides a printable HTML master spec sheet generator for all 75 SKUs.
 */

import { OFFICIAL_CATALOGUE_PDF_URL, PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';

export function downloadProductCatalogue(): void {
  const anchor = document.createElement('a');
  anchor.href = OFFICIAL_CATALOGUE_PDF_URL;
  anchor.download = 'Pushpa-Hand-Tools-Complete-75-SKU-Specifications.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function downloadMasterSpecSheetHtml(): void {
  const rows = PRODUCTS.map(
    (p) => `
      <tr>
        <td><strong>${p.sku}</strong></td>
        <td><strong>${p.name}</strong><div style="color:#475569;font-size:11px;margin-top:2px;">${p.categoryLabel}</div></td>
        <td>${p.material}</td>
        <td>${p.weightLabel}</td>
        <td>${p.lengthLabel}</td>
        <td>${p.specs.map((s) => `${s.label}: ${s.value}`).join(' · ')}</td>
        <td>${p.moq}</td>
        <td>${p.indicativePrice}</td>
      </tr>`,
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Pushpa Hand Tools — Complete 75-SKU Technical Specification Sheet</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0B1220; margin: 28px; }
    header { border-bottom: 3px solid #1E5BFF; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; }
    h1 { margin: 0; font-size: 22px; letter-spacing: -0.02em; }
    .sub { color: #475569; font-size: 12px; margin-top: 4px; }
    .meta { text-align: right; font-size: 11px; color: #334155; line-height: 1.5; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th { background: #0B1220; color: #fff; text-align: left; padding: 8px 6px; }
    td { border-bottom: 1px solid #E2E8F0; padding: 7px 6px; vertical-align: top; }
    tr:nth-child(even) td { background: #F8FAFC; }
    footer { margin-top: 20px; font-size: 11px; color: #64748B; border-top: 1px solid #CBD5E1; padding-top: 10px; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>PUSHPA HAND TOOLS — COMPLETE 75-SKU SPECIFICATION GUIDE</h1>
      <div class="sub">${SITE_CONFIG.taglinePrimary} · Drop-Forged in Jalandhar, Punjab (Est. ${SITE_CONFIG.foundingYear})</div>
    </div>
    <div class="meta">
      <div><strong>GSTIN:</strong> ${SITE_CONFIG.gstin} · <strong>IEC:</strong> ${SITE_CONFIG.iecCode}</div>
      <div>${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.line2}</div>
      <div>Phone: ${SITE_CONFIG.phoneDisplay} · Email: ${SITE_CONFIG.email}</div>
    </div>
  </header>
  <table>
    <thead>
      <tr>
        <th>SKU</th>
        <th>Product Name</th>
        <th>Material</th>
        <th>Weight</th>
        <th>Length / Size</th>
        <th>Full Factory Specifications</th>
        <th>MOQ</th>
        <th>Indicative Rate</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <footer>
    *All 75 Pushpa Hand Tools SKUs listed. Trade quotations issued with 18% GST tax invoice & E-Way bill.
  </footer>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Pushpa-Hand-Tools-75-SKU-Spec-Sheet.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
