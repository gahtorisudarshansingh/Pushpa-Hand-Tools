/**
 * Generates and downloads a crisp, print-ready Pushpa Hand Tools product
 * specification catalogue sheet (.html file that opens/prints cleanly to PDF)
 * without triggering blocked popups (window.open).
 *
 * Replace with a direct link to your official PDF file once uploaded to /public/.
 */

import { PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';

export function downloadProductCatalogue(): void {
  const rows = PRODUCTS.map(
    (p) => `
      <tr>
        <td><strong>${p.sku}</strong></td>
        <td>${p.name}</td>
        <td>${p.categoryLabel}</td>
        <td>${p.weightLabel}</td>
        <td>${p.lengthLabel}</td>
        <td>${p.handleType}</td>
        <td>${p.moq}</td>
        <td>${p.indicativePrice}</td>
      </tr>`,
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Pushpa Hand Tools — Trade & Product Catalogue</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0B1220; margin: 32px; }
    header { border-bottom: 3px solid #1E5BFF; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; }
    h1 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
    .sub { color: #475569; font-size: 13px; margin-top: 4px; }
    .meta { text-align: right; font-size: 12px; color: #334155; line-height: 1.5; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { background: #0B1220; color: #fff; text-align: left; padding: 10px 8px; }
    td { border-bottom: 1px solid #E2E8F0; padding: 9px 8px; vertical-align: top; }
    tr:nth-child(even) td { background: #F8FAFC; }
    footer { margin-top: 24px; font-size: 11px; color: #64748B; border-top: 1px solid #CBD5E1; padding-top: 12px; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>PUSHPA HAND TOOLS — OFFICIAL PRODUCT CATALOGUE</h1>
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
        <th>Category</th>
        <th>Weight</th>
        <th>Size</th>
        <th>Handle</th>
        <th>MOQ</th>
        <th>Indicative Rate</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <footer>
    *Indicative listing reference rates only. Final trade quotation depends on specification, order volume, GST (18%), and freight. Open this file in any browser and press Print → Save as PDF to share with your procurement team.
  </footer>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Pushpa-Hand-Tools-Catalogue-Jalandhar.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
