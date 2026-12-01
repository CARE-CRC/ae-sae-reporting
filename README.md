<div align="center">

<img src="https://raw.githubusercontent.com/CARE-CRC/.github/main/profile/assets/care-logo.svg" alt="C.A.R.E." width="360" />

<a href="https://github.com/CARE-CRC/ae-sae-reporting/blob/main/README_CN.md"><img src="https://img.shields.io/badge/中文-Chinese-e74c3c?style=for-the-badge" alt="中文" /></a>
<a href="https://github.com/CARE-CRC/ae-sae-reporting/blob/main/README.md"><img src="https://img.shields.io/badge/EN-English-2ea043?style=for-the-badge" alt="English" /></a>

<br />

# AE / SAE Reporting Guide

### A bilingual quick-reference for adverse-event reporting

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea043?style=flat-square)](LICENSE)
[![Site](https://img.shields.io/badge/Site-GitHub%20Pages-39d0d8?style=flat-square)](https://care-crc.github.io/ae-sae-reporting/)

</div>

---

> 🌐 **Language:** English · [Chinese](README_CN.md) · [Organization](https://github.com/CARE-CRC) · [Homepage](https://care-crc.github.io/)

---
## What it does

A bilingual quick-reference for **adverse event (AE)** and **serious adverse event (SAE)** reporting at the site. It includes:

- **Definitions** — AE, SAE, SUSAR explained in plain language (EN / 中文).
- **Reporting windows** — a timeline table for death / life-threatening events, non-fatal SAE, follow-up and SUSAR.
- **Five-step workflow** — recognize, document, notify, follow up, file.
- **Red flags** — common pitfalls to avoid.

Full EN / 中文 toggle across the interface and all content. Source data lives in [`data.json`](data.json).

> ⚠️ General reference based on ICH-GCP and common requirements. Actual timelines follow the approved protocol, current regulations and your institution's SOPs.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Structure

| File | Purpose |
| :--- | :--- |
| `index.html` | Bilingual quick-reference (Pages entry) |
| `i18n.js` | EN / 中文 interface strings |
| `data.json` | Definitions, timelines, workflow, red flags (EN + 中文) |
| `README.md` / `README_CN.md` | This documentation |

---

<div align="center">

<sub>Care as Root, Evidence as Proof · 以关怀为根，以证据为证</sub>

<sub>Part of [C.A.R.E.](https://github.com/CARE-CRC) — Compliance · Accuracy · Rigor · Ethics.</sub>

</div>
