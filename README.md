# Services PortHub TIS-Sugar (PWA)

## Deploy to GitHub Pages
1. Create a GitHub repository (for example `ServicesPortHub`).
2. Upload the contents of this folder to the repository root.
3. Repository Settings → Pages → Deploy from a branch → `main` / `(root)`.
4. Open `https://<github-username>.github.io/ServicesPortHub/`.

## Features
- 29 service links grouped into 4 categories.
- Responsive layout for desktop, tablet and mobile.
- Search by system name, Thai description or category.
- Category filters and locally saved favorites.
- PWA manifest, app icons and service worker for offline shell access.
- External services open in a new browser tab.

## Notes
- The portal shell can load offline after it has been visited once. The 29 external services still require their own network access.
- PWA installation requires HTTPS (GitHub Pages provides HTTPS).
- The list and descriptions are based on the 29 URLs supplied. Verify each service's ownership/access scope before production release.


## Portal password gate
- Portal entry screen asks for password `Tis12345`.
- Login lasts for the tab session; ticking "remember" keeps it for 30 days. Logout clears both.
- Important: this is a client-side convenience gate, not strong access control. The password is present in JavaScript and can be inspected or bypassed. For confidential/internal systems, protect the site with server-side authentication or an identity-aware access proxy.
