# Amazon ASIN, BSR & Referral Fee Opportunity Auditor (Offline CLI)

<p align="center">
  <a href="https://chromewebstore.google.com/detail/gcjhpekakbcemolnbmplaaaankbhdmoi"><img src="./assets/asinpulse_preview.png" alt="ASINPulse Chrome Web Store Extension" width="760" /></a>
</p>

Don't want CLI setup? 1-click install on Chrome Web Store (first **20 records free every run** · Mode A bulk-scans up to 50 search/storefront pages (`ASIN`, `price`, `rating`, `reviews`, `bought_mo`) & Mode B extracts single `/dp/` Best Sellers Rank (BSR) & top reviews): **[Install ASINPulse on Chrome Web Store](https://chromewebstore.google.com/detail/gcjhpekakbcemolnbmplaaaankbhdmoi)** | **[Features & `$29` Lifetime Deal](https://tools.intellifin.org/asinpulse)**

Audit Amazon ASIN CSV exports for BSR tiers, estimated referral fees, and low-rating product gaps in 15 seconds:
```bash
git clone https://github.com/luxiaolei/amazon-asin-bsr-fee-auditor && cd amazon-asin-bsr-fee-auditor && node scripts/audit-asin-csv.mjs --file ./examples/sample-asins.csv
```

| Tool | Capture Scope | Ceiling & Output | Price |
|---|---|---|---|
| **ASIN Auditor CLI (This Repo)** | Existing ASIN CSV spreadsheets | Fee estimates, BSR sort, gap filter | **Free (`MIT`)** |
| **[ASINPulse Chrome Extension](https://tools.intellifin.org/asinpulse)** | Mode A: 50-page search/storefront (`bought_mo`) · Mode B: single `/dp/` BSR & reviews | Up to 50 pages (`2,000+` ASINs) to Excel CSV/JSON | **Free (20 rows) / `$29` one-time LTD** |
| Legacy ASIN Extensions / Suites | Old MV2 DOM or monthly SaaS | Often capped at 300 ASINs or broken selectors | `$49-$99/mo` |

## Usage (100% Offline CLI)

```bash
node scripts/audit-asin-csv.mjs --file ./examples/sample-asins.csv
```

MIT Licensed.
