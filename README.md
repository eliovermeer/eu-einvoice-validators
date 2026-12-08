# eu-einvoice-validators

Zero-dependency JavaScript (ESM) validators for European EN 16931 e-invoicing fields:

- **German Leitweg-ID (`BT-10`)** — ISO 7064 Mod-97 check digit verification (`BR-DE-15`)
- **French SIREN & SIRET (`BT-30 / BT-34 / BT-49`)** — Luhn & 9/14-digit structure (`BR-FR-10 / BR-FR-13`)
- **EU VAT IDs (`BT-31 / BT-48`)** — DE ISO 7064, FR Mod-97 & BE/NL/AT/IT/ES/PL patterns
- **SEPA IBAN (`BT-84`)** — Country lengths & ISO 13616 Mod-97-10 check (`BR-DE-23`)
- **XRechnung Skonto (`BT-20`)** — Compliant `#SKONTO#TAGE=...#PROZENT=...#` builder (`BR-DE-18`)

## Free Browser Tools & 60-Rule Error Dictionary

- **11 Zero-Upload Browser Tools (Viewer, Free XML Generator, Peppol EAS, IBAN, VAT ID)**: [https://facturnorm.com/en/tools](https://facturnorm.com/en/tools)
- **Official KoSIT / Schematron / veraPDF Validator**: [https://facturnorm.com/en/validate](https://facturnorm.com/en/validate)
- **60-Code EN 16931 & BR-FR Error Dictionary**: [https://facturnorm.com/en/errors](https://facturnorm.com/en/errors)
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

Run tests with built-in Node test runner (Node 18+):

```bash
node --test test.mjs
```

## License

MIT License — FacturNorm ([facturnorm.com](https://facturnorm.com), operated by SINOEV LTD).
