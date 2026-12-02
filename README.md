# Amazon ASIN, BSR & Referral Fee Opportunity Auditor (Offline CLI)

Audit Amazon ASIN CSV exports for BSR tiers, estimated referral fees, and low-rating product gaps in 15 seconds:
```bash
git clone https://github.com/luxiaolei/amazon-asin-bsr-fee-auditor && cd amazon-asin-bsr-fee-auditor && node scripts/audit-asin-csv.mjs --file ./examples/sample-asins.csv
```

| Tool | Capture Scope | Ceiling & Output | Price |
|---|---|---|---|
| **ASIN Auditor CLI (This Repo)** | Existing ASIN CSV spreadsheets | Fee estimates, BSR sort, gap filter | **Free (`MIT`)** |
| **ASINPulse Chrome Extension** | Live Amazon search, `/dp/`, BSR & reviews | Up to 50 pages (`2,000+` ASINs) to Excel CSV/JSON | **Free (20 rows) / `$29` one-time LTD** |
| Legacy ASIN Extensions / Suites | Old MV2 DOM or monthly SaaS | Often capped at 300 ASINs or broken selectors | `$49-$99/mo` |

> **1-Click Chrome Web Store Install**: [ASINPulse: Amazon Bulk ASIN, Price, BSR & Review Exporter](https://chromewebstore.google.com/detail/gcjhpekakbcemolnbmplaaaankbhdmoi) | [Feature & LTD Details](https://money-scout-cws-license.ab-claudecodegate.workers.dev/asinpulse)

## Usage (100% Offline CLI)

```bash
node scripts/audit-asin-csv.mjs --file ./examples/sample-asins.csv
```

MIT Licensed.
