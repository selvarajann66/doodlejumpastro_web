# Doodle Jump Astro — Game Showcase Website

A responsive, one-page game showcase and Android download website.

## Included
- Responsive desktop and mobile layout
- Original generated game icon and space artwork
- About, features, power-ups, how-to-play and download sections
- Mobile navigation
- APK availability check before download
- No framework or build step required

## Preview locally
Open `index.html` in a browser. For the download check to work locally, use a local static server (for example, VS Code Live Server).

## Add your Android APK
1. Build and sign your release APK in Android Studio.
2. Copy the APK into this folder:
   `downloads/DoodleJumpAstro.apk`
3. Keep the exact filename, or update the link in `index.html`.
4. Test the download before publishing.

**Important:** No APK is included in this website ZIP. Do not publish a debug APK as the public release.

## Publish with GitHub Pages
1. Create a GitHub repository for the website.
2. Upload the contents of this folder (not the ZIP itself).
3. Open repository **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site.

## Customize
- Main colors and layout: `style.css`
- Page content and sections: `index.html`
- Mobile menu and APK link check: `script.js`
- Game icon: `assets/app-icon.jpg`
- Space background: `assets/space-world.webp`
