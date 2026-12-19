# CoVault Artists Network — Firebase handoff

This is a portable copy of the existing CoVault website preview, with the board spellings and PayPal donation button corrected. All 14 page/post paths in the latest Squarespace XML export are present. The design, archive and four local WebP images are preserved. No external web framework, database, billing service or build command is required.

## What to upload to GitHub
1. Create a private repository under CoVault's own GitHub organization.
2. Extract the ZIP. Upload the contents (not the ZIP): the dist folder, firebase.json, README.md, AGENTS.md, validate.py and .gitignore. Ensure firebase.json and dist are directly at repository root.
3. Keep the main branch as the reviewed source of truth. Give a second authorized board member their own access.

## Test Firebase
Use a computer with the Firebase CLI installed. Sign in as an authorized CoVault Google account. From the repository root, use the exact project ID shown in the Firebase console (not just the display name).
```sh
firebase login
firebase hosting:channel:deploy board-review --project YOUR_PROJECT_ID
```
The CLI will print a public, temporary preview URL. Share it with the board; confirm all pages and the donation checkout before approval. The PayPal link itself has been checked by Heather, but do not perform a payment unless independently intended. No custom domain is connected in this package. The noindex header discourages indexing, but does not restrict access.

Once we are ready to make the Firebase-hosted version available on its regular Firebase URL:
```sh
firebase deploy --only hosting --project YOUR_PROJECT_ID
```
Do not change covault.art DNS or cancel Squarespace until migration is approved and the site is tested. Remove the review-only noindex header before the official public launch.

Firebase docs:
- https://firebase.google.com/docs/hosting/test-preview-deploy
- https://firebase.google.com/docs/hosting/github-integration
- https://firebase.google.com/docs/hosting/full-config

## Routine updates
All editable pages are in dist/; shared design is in dist/style.css and optimized images in dist/media/. AGENTS.md documents the design and image limits for future maintainers or Codex. To add content, use the structure of an existing page. No separate CMS is currently configured; the plain HTML can be edited directly, and a Git-based CMS/content model can be added later. Make changes on a branch, review in a preview channel, and merge only after approval. Configure automated GitHub deployment after repository ownership and the first manual preview have been verified.
 
## Outstanding content and checks
- Confirm the final Uncommon Ground artist lineup, images and permissions before adding artist highlights. Some board profiles still need bios and artwork.
- The archive retains all exported paths, but the Squarespace export may omit historic image galleries or other assets. Review the archived posts before canceling Squarespace.
- The archived call is closed; future submissions may require reconnecting EntryThingy.
- Firebase deployment, repository upload, and the actual live-domain switch have not been done by this package.
- The image limits are maintenance guidelines, not an automated upload validator.
