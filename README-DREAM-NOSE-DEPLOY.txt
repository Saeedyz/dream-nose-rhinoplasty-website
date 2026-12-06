DREAM NOSE WEBSITE — UPDATED PROJECT
=====================================

WHAT HAS BEEN UPDATED
---------------------
1. Before/After case cards now use a landscape comparison frame with two equal portrait panels. Images use object-contain so the complete clinical photograph remains visible without stretching or automatic cropping.
2. Gallery upload previews also preserve the photograph's proportions. Image processing keeps the original aspect ratio and uses a larger 1800 px maximum dimension.
3. Website QR code now points to https://dreamnose.netlify.app/ (both the generated QR component and downloadable PNG/SVG assets).
4. Known public social profiles have been added: Instagram, TikTok, YouTube and LinkedIn. Facebook is intentionally left unlinked because its exact profile URL has not been supplied.
5. Added canonical URL, Open Graph and Twitter sharing metadata, basic Physician structured data, robots.txt, sitemap.xml, Netlify headers and SPA fallback.
6. Added Netlify build configuration (npm run build; publish dist; Node 22).

IMPORTANT LIMITATIONS — PLEASE READ
-----------------------------------
A. The gallery's current browser storage is NOT a public website upload system. Cases added in the preview tool remain in that particular browser and are not visible to website visitors. The gallery text now says this clearly.
B. A secure, password-protected gallery publishing system has NOT been connected. This requires a backend service (for example, Supabase or a secure serverless upload workflow), account credentials, storage policies and authentication. Do not upload identifiable patient photographs to a public folder or use the current browser-only preview as a publishing tool. Use only photographs covered by documented patient consent.
C. The Islamabad, Multan and Swabi clinic names, addresses, timings and map URLs remain placeholders because verified details were not present in the source project. They have not been invented.
D. Facebook profile URL and practice email were not supplied and remain unset.
E. The project's dependencies could not be installed in this environment because the package installation timed out. Therefore a production build could not be run here. The source edits are packaged, but the build must be verified by Netlify before publishing.

HOW TO DEPLOY SAFELY TO NETLIFY
-------------------------------
This ZIP contains the SOURCE project, not a prebuilt dist folder. Netlify Drop normally expects a built site folder, so do not simply drag this source ZIP onto Netlify Drop.

Recommended beginner route (GitHub + Netlify):
1. Keep your current live Netlify site unchanged.
2. Download and extract this ZIP on your computer.
3. Sign in to GitHub and create a new private repository named dreamnose-website-update.
4. Upload the extracted project files and folders to that repository (upload the contents, not the ZIP file itself). Include package.json, package-lock.json, src, public, index.html, vite.config.ts, tsconfig.json and netlify.toml.
5. In Netlify choose Add new project / Import an existing project, connect GitHub and select the new repository.
6. Netlify should read netlify.toml automatically. Confirm build command is `npm run build` and publish directory is `dist`.
7. Let Netlify build a preview. If the build succeeds, test the preview URL on desktop and mobile before assigning it to the existing dreamnose.netlify.app site.
8. Do not replace the current live deployment until the preview is checked.

If any step is unclear, stop and ask for help rather than deleting or overwriting the existing site.
