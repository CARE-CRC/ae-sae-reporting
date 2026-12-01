<div align="center">

<img src="https://raw.githubusercontent.com/CARE-CRC/.github/main/profile/assets/care-logo.svg" alt="C.A.R.E." width="360" />

<a href="https://github.com/CARE-CRC/ae-sae-reporting/blob/main/README.md"><img src="https://img.shields.io/badge/EN-English-2ea043?style=for-the-badge" alt="English" /></a>
<a href="https://github.com/CARE-CRC/ae-sae-reporting/blob/main/README_CN.md"><img src="https://img.shields.io/badge/中文-Chinese-e74c3c?style=for-the-badge" alt="中文" /></a>

<br />

# AE / SAE 报告指南

### 不良事件报告的中英双语快速参考

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea043?style=flat-square)](LICENSE)
[![Site](https://img.shields.io/badge/站点-GitHub%20Pages-39d0d8?style=flat-square)](https://care-crc.github.io/ae-sae-reporting/)

</div>

---

> 🌐 **语言：** [英文](README.md) · 中文 · [组织](https://github.com/CARE-CRC) · [主页](https://care-crc.github.io/)

---
## 功能

面向研究中心的中英双语**不良事件（AE）与严重不良事件（SAE）报告**快速参考，包含：

- **定义**——以通俗语言解释 AE、SAE、SUSAR（中英双语）。
- **报告时限**——死亡 / 危及生命事件、非致死 SAE、随访与 SUSAR 的时限表。
- **五步流程**——识别、记录、通知、随访、归档。
- **常见疏漏**——需避免的典型问题。

界面与全部内容支持完整中英文切换。源数据存储于 [`data.json`](data.json)。

> ⚠️ 基于 ICH-GCP 与常见要求的通用参考。实际时限以已批准方案、现行法规与本机构 SOP 为准。

## 本地运行

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 结构

| 文件 | 用途 |
| :--- | :--- |
| `index.html` | 双语快速参考（Pages 入口） |
| `i18n.js` | 中英文界面词条 |
| `data.json` | 定义、时限、流程、警示（中英双语） |
| `README.md` / `README_CN.md` | 本文档 |

---

<div align="center">

<sub>以关怀为根，以证据为证 · Care as Root, Evidence as Proof</sub>

<sub>属于 [C.A.R.E.](https://github.com/CARE-CRC)——合规 · 精准 · 严谨 · 伦理。</sub>

</div>
