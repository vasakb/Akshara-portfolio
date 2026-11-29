# Akshara P — Portfolio Website

A clean, responsive developer portfolio built from your resume using semantic HTML, CSS, and vanilla JavaScript.

## Files

- `index.html` — Page structure, sections, and modal layout
- `styles.css` — Light/dark theme tokens, typography, and responsive grid styles
- `portfolio-data.js` — **Single place to edit your content and add deployed / GitHub URLs**
- `main.js` — Project filtering, modal details drawer, theme toggle, copy-to-clipboard, and mailto composer

## Updating Deployed & Repository Links Later

Open `portfolio-data.js`:

1. **Profile GitHub URL**: Set `profile.github` to your GitHub profile URL (e.g., `"https://github.com/your-username"`).
2. **Project Links**: For each project (`uber-clone`, `ecommerce-website`, `lost-and-found`), fill in:
   - `liveUrl`: your deployed site URL (Vercel, Render, Netlify, etc.)
   - `githubUrl`: your GitHub repository URL

Once a URL is added, the `"Deployment links coming soon"` badge automatically switches to live **Live Demo** and **GitHub** buttons on both the project cards and the project details modal.

## Preview Locally

Run a local static server from this folder:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173` in your browser.
