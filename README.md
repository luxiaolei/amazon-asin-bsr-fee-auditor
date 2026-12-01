# Amazon ASIN, BSR & Referral Fee Opportunity Auditor (Offline CLI)

> Zero-dependency Node.js script that audits bulk Amazon ASIN CSV exports, estimates 15% referral fees, sorts by Best Sellers Rank (BSR), and flags high-demand / low-rating competitor gaps (`BSR <= 50,000` & `rating <= 3.9★`).

## Tired of Broken 300-ASIN Extensions & `$49–$99/mo` Seller Subscriptions?

Install **[ASINPulse — Amazon Bulk ASIN, Price, BSR & Review Exporter](https://chromewebstore.google.com/detail/asinpulse-%E2%80%94-amazon-bulk-a/gcjhpekakbcemolnbmplaaaankbhdmoi)** on Chrome Web Store:
- Extracts bulk ASINs, prices, ratings, BSR, and customer reviews across up to **50 Amazon pages** into CSV & JSON
- Replaces broken 300-ASIN ceiling extensions (`ASINFetcher`, legacy review extractors) with least-privilege `amazon.com/*` MV3 isolation
- Free 20-row export on Chrome Web Store · **$29 one-time Lifetime License** (vs `$49–$99/mo` SaaS)
- Details & Comparison: https://money-scout-cws-license.ab-claudecodegate.workers.dev/asinpulse

## Usage (100% Offline CLI)

```bash
node scripts/audit-asin-csv.mjs --file ./examples/sample-asins.csv
```

MIT Licensed.
