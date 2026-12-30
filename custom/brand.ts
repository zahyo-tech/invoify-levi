// Levi Customization Seam (`custom/brand.ts`)
// Edit ONLY this file (and `custom/templates/**`) in custom forks to rebrand Invoify
// with zero merge conflicts during automated upstream Levi Sync upgrades.

export type BrandFontId = "outfit" | "plexSans" | "sourceSerif" | "plexMono";
export type BrandDensity = "compact" | "comfortable" | "spacious";

export interface BrandConfig {
    /** Display name shown in the navbar, browser tab, and metadata. */
    name: string;
    /** Optional short subtitle shown beside the wordmark when logoMode is "wordmark". */
    tagline: string;
    /** "default" renders the stock Invoify SVG logo; "wordmark" renders your custom brand mark. */
    logoMode: "default" | "wordmark";
    /** Default accent hex color (#RRGGBB) for invoice templates and brand badge. */
    accentColor: string;
    /** Default invoice font family. */
    fontId: BrandFontId;
    /** Default invoice spacing density. */
    density: BrandDensity;
    /** Default ISO 4217 currency code (e.g. "USD", "EUR", "GBP", "KRW"). */
    defaultCurrency: string;
    /** Default invoice PDF template number (1–13). */
    defaultPdfTemplate: number;
    /** Pre-filled payment terms for every new invoice (e.g. "Net 14"). */
    defaultPaymentTerms: string;
    /** Pre-filled footer/notes text for every new invoice. */
    defaultNotes: string;
    /** Pre-filled "Bill From" sender details for your studio or business. */
    defaultSender: {
        name: string;
        address: string;
        zipCode: string;
        city: string;
        country: string;
        email: string;
        phone: string;
    };
    /** Pre-filled bank/payment details for every new invoice. */
    defaultBank: {
        bankName: string;
        accountName: string;
        accountNumber: string;
    };
    /** Optional custom footer credit shown alongside upstream MIT attribution. */
    footer: {
        label: string;
        url: string;
        showUpstreamCredit: boolean;
    };
}

export const BRAND_CONFIG: BrandConfig = {
    name: "Invoify",
    tagline: "Open-Source Invoice Generator",
    logoMode: "default",
    accentColor: "not-a-valid-hex",
    fontId: "outfit",
    density: "comfortable",
    defaultCurrency: "USD",
    defaultPdfTemplate: 1,
    defaultPaymentTerms: "",
    defaultNotes: "",
    defaultSender: {
        name: "",
        address: "",
        zipCode: "",
        city: "",
        country: "",
        email: "",
        phone: "",
    },
    defaultBank: {
        bankName: "",
        accountName: "",
        accountNumber: "",
    },
    footer: {
        label: "",
        url: "",
        showUpstreamCredit: true,
    },
};
