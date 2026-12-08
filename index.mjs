/**
 * Zero-dependency EU EN 16931 e-invoicing identifier & syntax validators.
 * Online interactive tools: https://facturnorm.com/en/tools
 */

function luhnValid(digits) {
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = Number(digits[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

/** Validate German B2G Leitweg-ID (format + ISO 7064 Mod-97 check digits). */
export function validateLeitwegId(raw) {
  const value = String(raw || "").trim();
  const parts = value.split("-");
  if (parts.length !== 2 && parts.length !== 3) return { valid: false, reason: "Expected 2 or 3 hyphen-separated segments" };
  const grobe = parts[0];
  const feine = parts.length === 3 ? parts[1] : "";
  const check = parts[parts.length - 1];
  if (!/^\d{2,12}$/.test(grobe) || (parts.length === 3 && !/^[A-Za-z0-9]{1,30}$/.test(feine)) || !/^\d{2}$/.test(check) || value.length > 46) {
    return { valid: false, reason: "Invalid segment syntax or length > 46" };
  }
  const base = `${grobe}${feine}`.toUpperCase();
  let numeric = "";
  for (const ch of base) {
    const c = ch.charCodeAt(0);
    numeric += c >= 48 && c <= 57 ? ch : String(c - 55);
  }
  let rem = 0;
  for (const d of `${numeric}00`) rem = (rem * 10 + Number(d)) % 97;
  const expected = String(98 - rem).padStart(2, "0");
  return { valid: expected === check, expectedCheckDigits: expected, actualCheckDigits: check };
}

/** Validate French 9-digit SIREN (Luhn). */
export function validateSiren(raw) {
  const digits = String(raw || "").replace(/\s+/g, "");
  return { valid: /^\d{9}$/.test(digits) && luhnValid(digits), normalized: digits };
}

/** Validate French 14-digit SIRET (Luhn + SIREN prefix check). */
export function validateSiret(raw) {
  const digits = String(raw || "").replace(/\s+/g, "");
  const siren = digits.slice(0, 9);
  const sirenOk = /^\d{9}$/.test(siren) && luhnValid(siren);
  const valid = /^\d{14}$/.test(digits) && sirenOk && (digits.startsWith("356000000") || luhnValid(digits));
  return { valid, siren, nic: digits.slice(9), normalized: digits };
}

function checkDeVatMod1110(digits) {
  let product = 10;
  for (let i = 0; i < 8; i += 1) {
    let sum = (Number(digits[i]) + product) % 10;
    if (sum === 0) sum = 10;
    product = (2 * sum) % 11;
  }
  let check = 11 - product;
  if (check === 10) check = 0;
  return check === Number(digits[8]);
}

/** Validate EU VAT ID format + mathematical checksum (where defined for DE/FR). */
export function validateEuVatId(raw) {
  const normalized = String(raw || "").replace(/[\s.-]+/g, "").toUpperCase();
  const patterns = {
    DE: /^DE[1-9]\d{8}$/,
    FR: /^FR[0-9A-HJ-NP-Z]{2}\d{9}$/,
    AT: /^ATU\d{8}$/,
    BE: /^BE[01]\d{9}$/,
    NL: /^NL\d{9}B\d{2}$/,
    IT: /^IT\d{11}$/,
    ES: /^ES[A-Z0-9]\d{7}[A-Z0-9]$/,
    PL: /^PL\d{10}$/,
  };
  const prefix = normalized.slice(0, 2);
  const regex = patterns[prefix];
  if (!regex || !regex.test(normalized)) return { valid: false, formatValid: false, checksumValid: false, normalized };

  let checksumValid = true;
  if (prefix === "DE") checksumValid = checkDeVatMod1110(normalized.slice(2));
  if (prefix === "FR" && /^\d{2}/.test(normalized.slice(2, 4))) {
    const siren = Number(normalized.slice(4));
    checksumValid = (12 + 3 * (siren % 97)) % 97 === Number(normalized.slice(2, 4));
  }
  return { valid: checksumValid, formatValid: true, checksumValid, normalized };
}

const IBAN_LENGTHS = { AT: 20, BE: 16, CH: 21, DE: 22, ES: 24, FR: 27, GB: 22, IT: 27, LU: 20, NL: 18, PL: 28 };

/** Validate SEPA / ISO 13616 IBAN length and Mod-97-10 check digits. */
export function validateIban(raw) {
  const cleaned = String(raw || "").replace(/\s+/g, "").toUpperCase();
  const country = cleaned.slice(0, 2);
  const expectedLen = IBAN_LENGTHS[country];
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(cleaned)) return { valid: false, normalized: cleaned };
  if (expectedLen && cleaned.length !== expectedLen) return { valid: false, normalized: cleaned };

  let rem = 0;
  for (const ch of `${cleaned.slice(4)}${cleaned.slice(0, 4)}`) {
    const c = ch.charCodeAt(0);
    rem = c >= 48 && c <= 57 ? (rem * 10 + Number(ch)) % 97 : (rem * 100 + (c - 55)) % 97;
  }
  return { valid: rem === 1, country, normalized: cleaned };
}

/** Format a valid KoSIT BR-DE-18 Skonto string for BT-20. */
export function formatXRechnungSkonto(days, percent) {
  const d = Math.max(1, Math.round(Number(days)));
  const p = Number(percent).toFixed(2);
  return `#SKONTO#TAGE=${d}#PROZENT=${p}#`;
}
