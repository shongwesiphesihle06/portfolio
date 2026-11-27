# Siphesihle Shongwe - Portfolio

Two glassmorphism, iOS-style portfolio designs. Pure HTML/CSS/JS, no build step.

- `index.html` chooser page
- `portfolio-1-iphone/` lock screen, home screen and apps (iPhone experience)
- `portfolio-2-ios-scroll/` light scrolling site with tab bar, bottom sheets and CV viewer
- `content.js` ALL the text lives here. Edit once, both designs update.
- `cv/` CV PDF + internship request letter. `assets/` optimised images.

## Host on GitHub Pages
1. Create a repository (e.g. `siphesihle-portfolio`) and upload everything in this folder to the repo root.
2. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Your site appears at `https://<username>.github.io/siphesihle-portfolio/` in a minute or two.

To choose one design as the main page, copy that design's `index.html` to the root and change `../` paths to `./`.

## Update the CV
Replace `cv/Siphesihle_Shongwe_CV.pdf` and `assets/cv-preview.webp` (a PNG/WebP image of page 1, about 900px wide).
