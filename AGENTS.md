# CoVault Artists Network website maintenance
This static website is the source used for CoVault's Firebase Hosting; files in dist/ are the editable source and the deployable output. No build is needed.
- Preserve the existing light teal palette, typography, responsive layout, navigation, and design tokens in dist/style.css unless the board explicitly asks for a redesign.
- Make targeted edits only. Preserve all historic blog URLs, copy, artwork credits, and working links. Do not regenerate the entire site for a routine update. Keep the home page and /home/ alias in sync.
- Board member names: Theresa DeVost (Treasurer); Carol Romm (Board Member). Preserve the old profile URL aliases.
- The donation link is https://www.paypal.com/ncp/payment/UKGBHGMTZGY94 and the current drive is $2,000 for Uncommon Ground at Curb Gallery. Do not change either without approval. Never handle donor payment information.
- Add new exhibition content or artist profiles as standalone pages using the existing shared styles. Publish only artwork and artist information approved for public display; do not publish private contact details, entry spreadsheets, or unconfirmed participation. Never invent bios, prices, credits, or dates.
- For new image uploads, prefer WebP or JPEG; target <= 350 KB, max 1 MB per image, and <=1600 px on the long side unless an art-detail exception is approved. Preserve the original privately; maintain aspect ratio and color. Use lazy loading below the fold and meaningful alt text.
- Maintain internal links and accessible headings; run python3 validate.py before opening a pull request. Review changes and preview before merging or publishing. Never commit credentials, donor data, or service account keys.
- The review Firebase configuration currently adds X-Robots-Tag: noindex, nofollow. Remove that header only when the board approves the public domain migration. This is not password protection.
