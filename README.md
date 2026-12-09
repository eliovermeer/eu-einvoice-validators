# eu-einvoice-validators

Zero-dependency JavaScript (ESM) validators for European EN 16931 e-invoicing fields:

- **German Leitweg-ID (`BT-10`)** — ISO 7064 Mod-97 check digit verification (`BR-DE-15`)
- **French SIREN & SIRET (`BT-30 / BT-34 / BT-49`)** — Luhn & 9/14-digit structure (`BR-FR-10 / BR-FR-13`)
- **EU VAT IDs (`BT-31 / BT-48`)** — DE ISO 7064, FR Mod-97 & BE/NL/AT/IT/ES/PL patterns
- **SEPA IBAN (`BT-84`)** — Country lengths & ISO 13616 Mod-97-10 check (`BR-DE-23`)
- **XRechnung Skonto (`BT-20`)** — Compliant `#SKONTO#TAGE=...#PROZENT=...#` builder (`BR-DE-18`)

## Full EN 16931 / Schematron / veraPDF Validation API

Need server-side deterministic checks across XSD, KoSIT / EN 16931 / XP Z12-012 / Peppol Schematron, and veraPDF ISO 19005-3 PDF/A-3b?

- **Developer Hub & CI/CD Examples (curl, Node, Python, GitHub Actions)**: [https://facturnorm.com/en/developers](https://facturnorm.com/en/developers)
- **OpenAPI 3.1 Specification (`POST /api/validate`)**: [https://facturnorm.com/openapi.json](https://facturnorm.com/openapi.json)

*(Technical validation only on EU servers with zero retention — not a French PA/PDP, not a Peppol Access Point, not a GoBD archive, and not tax/legal advice.)*

## Free Browser Tools & 100-Rule Error Dictionary

- **15 Zero-Upload Browser Tools (Viewer, Free XML Generator, BT-Code XPath Lookup, BR-CO-15 Rounding Debugger, Peppol EAS, IBAN, VAT ID, XML Diff)**: [https://facturnorm.com/en/tools](https://facturnorm.com/en/tools)
- **Official KoSIT / Schematron / veraPDF Validator**: [https://facturnorm.com/en/validate](https://facturnorm.com/en/validate)
- **100-Code EN 16931 & BR-FR Error Dictionary**: [https://facturnorm.com/en/errors](https://facturnorm.com/en/errors)
- **100 XML Test Fixtures**: [eliovermeer/facturnorm-en16931-test-invoices](https://github.com/eliovermeer/facturnorm-en16931-test-invoices)

## Usage

```js
import {
  validateLeitwegId,
  validateSiret,
  validateEuVatId,
  validateIban,
  formatXRechnungSkonto,
} from "./index.mjs";

console.log(validateLeitwegId("04011000-1234512345-06")); // { valid: true, ... }
console.log(validateIban("DE89 3704 0044 0532 0130 00")); // { valid: true, ... }
console.log(formatXRechnungSkonto(14, 2)); // "#SKONTO#TAGE=14#PROZENT=2.00#"
```

Run tests with the built-in Node test runner (Node 20/22 verified in GitHub Actions CI):

```bash
node --test test.mjs
```

## License

MIT License — FacturNorm ([facturnorm.com](https://facturnorm.com), operated by SINOEV LTD).
