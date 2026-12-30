# Customizing Invoify (Levi Seam Guide)

This repository is enabled for **Levi Factory** ([view live hub](https://levi.zahyo.tech/projects/github/zahyo-tech/invoify-levi)). To customize this app for your own business or studio while keeping **0-conflict automated upstream syncs**, edit **only** the declared seams in `levi.json`:

## Safe Customization Seams
1. **`custom/brand.ts`** — Single-file brand & defaults seam:
   - Set `logoMode: "wordmark"`, `name`, `tagline`, and `accentColor` (`#RRGGBB`) for instant rebranding.
   - Set `defaultSender` (`name`, `address`, `zipCode`, `city`, `country`, `email`, `phone`) and `defaultBank` so every new invoice opens pre-filled with your studio's billing info.
   - Set `defaultCurrency` (`USD`, `EUR`, `GBP`, etc.), `defaultPaymentTerms` (e.g. `"Net 14"`), `defaultNotes`, `defaultPdfTemplate` (`1`–`13`), `fontId`, `density`, and `footer` (`label`, `url`, `showUpstreamCredit`).
2. **`custom/templates/**`** — Drop-in directory for custom fork templates or helpers.

## Rules for Coding Agents
- **Do NOT edit core files under `app/`, `lib/`, `components/`, or `.github/`** on a custom fork unless the fork owner explicitly adds a `core_patches` entry in `levi.json`.
- If a customization needs a new core hook, open a GitHub issue labeled `levi-open` on `zahyo-tech/invoify-levi` (or contribute an upstream PR).
- Always verify locally before pushing:
  ```bash
  npm run test:brand
  npm run lint
  npm run build
  ```

## Switching a Fork to Loop B (`custom_fork`)
In your fork's `levi.json`, set `"mode": "custom_fork"` and add `"upstream": { "repo": "zahyo-tech/invoify-levi", "pinned_sha": "<40-char-upstream-HEAD-sha>", "auto_sync": "pr" }` (resolve the SHA with `git rev-parse HEAD` before customizing). Because `levi.json` is a protected security-tier path, that one-time mode-switch PR requires fork-owner approval (`NEEDS_HUMAN`); all subsequent PRs editing only `custom/brand.ts` or `custom/templates/**` pass Seam Guard automatically.
