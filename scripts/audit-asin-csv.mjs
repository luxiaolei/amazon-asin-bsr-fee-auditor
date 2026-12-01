#!/usr/bin/env node
/**
 * Offline Amazon ASIN, Price, Rating & BSR CSV Opportunity Auditor (MIT, zero deps).
 * Identifies high-price / low-rating competitor listings from bulk ASIN exports.
 *
 * Usage:
 *   node scripts/audit-asin-csv.mjs --file ./examples/sample-asins.csv
 */
import fs from "node:fs";

function parseCsvRows(text) {
  const cleaned = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleaned[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += ch;
      continue;
    }
    if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && cleaned[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = []; field = "";
    } else field += ch;
  }
  row.push(field);
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

function toNum(v) {
  const n = Number(String(v || "").replace(/[^0-9.\-]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const fileIdx = process.argv.indexOf("--file");
if (fileIdx === -1 || !process.argv[fileIdx + 1]) {
  console.error("Usage: node scripts/audit-asin-csv.mjs --file <asins.csv>");
  process.exit(1);
}

const rows = parseCsvRows(fs.readFileSync(process.argv[fileIdx + 1], "utf8"));
if (rows.length < 2) process.exit(1);
const headers = rows[0].map((h) => h.trim().toLowerCase());

const audited = [];
for (let i = 1; i < rows.length; i++) {
  const rec = {};
  headers.forEach((h, idx) => { rec[h] = (rows[i][idx] ?? "").trim(); });
  const price = toNum(rec.price || rec.price_usd);
  const rating = toNum(rec.rating);
  const reviews = toNum(rec.reviews || rec.review_count);
  const bsr = toNum(rec.bsr || rec.best_sellers_rank);
  const estReferralFee = +(price * 0.15).toFixed(2);
  const weakRatingGap = rating > 0 && rating <= 3.9 && bsr > 0 && bsr <= 50000;
  audited.push({
    asin: rec.asin || "",
    title: rec.title || "",
    priceUsd: price,
    rating,
    reviews,
    bsr,
    estReferralFee15Pct: estReferralFee,
    opportunityFlag: weakRatingGap ? "HIGH_DEMAND_WEAK_RATING" : "STANDARD",
  });
}

audited.sort((a, b) => (a.bsr || 9e9) - (b.bsr || 9e9));
console.log(JSON.stringify({
  totalAsins: audited.length,
  highDemandWeakRatingCount: audited.filter((x) => x.opportunityFlag === "HIGH_DEMAND_WEAK_RATING").length,
  rows: audited,
}, null, 2));
