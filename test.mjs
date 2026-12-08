import test from "node:test";
import assert from "node:assert/strict";
import {
  validateLeitwegId,
  validateSiren,
  validateSiret,
  validateEuVatId,
  validateIban,
  formatXRechnungSkonto,
} from "./index.mjs";

test("Leitweg-ID Mod-97 check", () => {
  assert.equal(validateLeitwegId("04011000-1234512345-06").valid, true);
  assert.equal(validateLeitwegId("04011000-1234512345-99").valid, false);
});

test("SIREN & SIRET Luhn checks", () => {
  assert.equal(validateSiren("732829320").valid, true);
  assert.equal(validateSiren("732829321").valid, false);
  assert.equal(validateSiret("73282932000074").valid, true);
  assert.equal(validateSiret("73282932000075").valid, false);
});

test("EU VAT ID format & checksum checks", () => {
  assert.equal(validateEuVatId("DE136695976").valid, true);
  assert.equal(validateEuVatId("FR40303265045").valid, true);
  assert.equal(validateEuVatId("BE0403170701").valid, true);
  assert.equal(validateEuVatId("XX12345").formatValid, false);
});

test("IBAN ISO 13616 Mod-97 checks", () => {
  assert.equal(validateIban("DE89 3704 0044 0532 0130 00").valid, true);
  assert.equal(validateIban("FR76 3000 6000 0112 3456 7890 189").valid, true);
  assert.equal(validateIban("DE89370400440532013001").valid, false);
});

test("KoSIT BR-DE-18 Skonto syntax formatter", () => {
  assert.equal(formatXRechnungSkonto(14, 2), "#SKONTO#TAGE=14#PROZENT=2.00#");
});
