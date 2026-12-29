import assert from "node:assert/strict";
import test from "node:test";
import { BRAND_CONFIG } from "../custom/brand.ts";

const VALID_FONTS = new Set(["outfit", "plexSans", "sourceSerif", "plexMono"]);
const VALID_DENSITIES = new Set(["compact", "comfortable", "spacious"]);

test("custom/brand.ts seam exports valid brand identity, colors, currency, and invoice defaults", () => {
    assert.equal(typeof BRAND_CONFIG.name, "string");
    assert.ok(BRAND_CONFIG.name.trim().length >= 1 && BRAND_CONFIG.name.trim().length <= 60, "BRAND_CONFIG.name must be 1–60 chars");
    assert.ok(BRAND_CONFIG.logoMode === "default" || BRAND_CONFIG.logoMode === "wordmark", 'logoMode must be "default" or "wordmark"');
    assert.match(BRAND_CONFIG.accentColor, /^#[0-9a-fA-F]{6}$/, "accentColor must be a 6-digit hex color (#RRGGBB)");
    assert.ok(VALID_FONTS.has(BRAND_CONFIG.fontId), `fontId must be one of ${[...VALID_FONTS].join(", ")}`);
    assert.ok(VALID_DENSITIES.has(BRAND_CONFIG.density), `density must be one of ${[...VALID_DENSITIES].join(", ")}`);
    assert.match(BRAND_CONFIG.defaultCurrency, /^[A-Z]{3}$/, "defaultCurrency must be a 3-letter uppercase ISO 4217 code");
    assert.ok(
        Number.isInteger(BRAND_CONFIG.defaultPdfTemplate) &&
            BRAND_CONFIG.defaultPdfTemplate >= 1 &&
            BRAND_CONFIG.defaultPdfTemplate <= 13,
        "defaultPdfTemplate must be an integer between 1 and 13"
    );
    assert.equal(typeof BRAND_CONFIG.defaultSender.name, "string");
    assert.equal(typeof BRAND_CONFIG.defaultBank.bankName, "string");
});
