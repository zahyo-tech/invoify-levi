# Customizing Invoify (Levi Seam Guide)

This repository is enabled for **Levi Factory (Loop A + Loop B)**. To customize this app for your own business/studio while keeping **0-conflict automated upstream syncs**, edit **only** the declared seams in `levi.json`:

## Safe Customization Seams
1. **`custom/brand.ts`** — Single-file brand & defaults seam:
   - Set `logoMode: "wordmark"`, `name`, `tagline`, and `accentColor` (`#RRGGBB`) for instant rebranding.
   - Set `defaultSender` (`name`, `address`, `city`, `country`, `email`, `phone`) and `defaultBank` so every new invoice opens pre-filled with your studio's billing info.
   - Set `defaultCurrency` (`USD`, `EUR`, `GBP`, etc.), `defaultPaymentTerms` (e.g. `"Net 14"`), `defaultNotes`, `defaultPdfTemplate` (`1`–`13`), `fontId`, and `density`.
2. **`custom/templates/**`** — Drop-in directory for custom fork templates or helpers.

## Rules for Coding Agents
- **Do NOT edit core files under `app/`, `lib/`, `components/`, or `.github/`** on a custom fork unless the user explicitly asks to add a `core_patches` entry in `levi.json`.
- If a customization needs a new core hook, propose an upstream task on `zahyo-tech/invoify-levi` via Levi MCP (`propose_task`).
- Always verify locally before pushing:
  ```bash
  npm run test:brand
  npm run lint
  npm run build
  ```

## Switching a Fork to Loop B (`custom_fork`)
In your fork's `levi.json`, set `"mode": "custom_fork"` and keep `"upstream": { "repo": "zahyo-tech/invoify-levi", "pinned_sha": "<40-char-sha>", "auto_sync": "pr" }`.
