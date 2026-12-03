/**
 * Generates and downloads a complete, print-ready 75-SKU technical
 * specification catalogue (HTML with @media print PDF layout) for all
 * Pushpa Hand Tools products.
 */

import { PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';

export function downloadProductCatalogue(): void {
  downloadMasterSpecSheetHtml();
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
  <title>Pushpa Hand Tools — Complete 75-SKU Technical Specification Guide</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0B1220; margin: 28px; }
    header { border-bottom: 3px solid #1E5BFF; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    h1 { margin: 0; font-size: 22px; letter-spacing: -0.02em; }
    .sub { color: #475569; font-size: 12px; margin-top: 4px; }
    .meta { text-align: right; font-size: 11px; color: #334155; line-height: 1.5; }
    .print-bar { margin-bottom: 16px; display: flex; justify-content: flex-end; }
    .print-btn { background: #1E5BFF; color: #fff; border: 0; padding: 8px 14px; font-size: 12px; font-weight: 700; border-radius: 6px; cursor: pointer; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th { background: #0B1220; color: #fff; text-align: left; padding: 8px 6px; }
    td { border-bottom: 1px solid #E2E8F0; padding: 7px 6px; vertical-align: top; }
    tr:nth-child(even) td { background: #F8FAFC; }
    footer { margin-top: 20px; font-size: 11px; color: #64748B; border-top: 1px solid #CBD5E1; padding-top: 10px; }
    @media print { .print-bar { display: none; } body { margin: 12px; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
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
    *All 75 Pushpa Hand Tools SKUs listed. Trade quotations issued with 18% GST tax invoice &amp; E-Way bill.
  </footer>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Pushpa-Hand-Tools-Complete-75-SKU-Catalogue.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
