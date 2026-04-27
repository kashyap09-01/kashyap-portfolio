# KVH Kashyap — Personal Portfolio

A single-page application (SPA) portfolio for Venkata Hanumath Kashyap Kotamraju — AI Platform Engineer at FedEx.

## Stack

- Pure HTML, CSS, JavaScript — zero build step, zero dependencies to install
- [Three.js r128](https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js) — 3D particle network hero animation (loaded via CDN)
- [Google Fonts](https://fonts.google.com) — Playfair Display, DM Sans, JetBrains Mono
- [Gemini API](https://ai.google.dev/gemini-api/docs/models/gemini-2.5-flash-lite) — AI chatbot powered by gemini-2.5-flash-lite

---

## Project Structure

```
kashyap-portfolio/
├── index.html          ← entire SPA (single file)
└── public/
    └── images/
```

---


## Deployment Options

### GitHub Pages (static, no chatbot backend)
1. Push to a GitHub repo
2. Go to Settings → Pages → Source: `main` branch, `/ (root)`
3. Your site is live at `https://yourusername.github.io/kashyap-portfolio`

### Netlify (recommended — free, fast, custom domain)
1. Drag & drop the `kashyap-portfolio/` folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Done. Add custom domain in settings.
3. Add the Worker URL for chatbot.

### Vercel
```bash
npx vercel
```
Point root to `kashyap-portfolio/`.

### Self-hosted (any Linux VPS)
```bash
# Install nginx
sudo apt install nginx
# Copy files
sudo cp -r kashyap-portfolio/* /var/www/html/
# Done — site runs on port 80
```

---

## Upgrading the Chatbot to RAG

When ready to upgrade to a proper RAG chatbot:

1. Create a vector database (Pinecone, Weaviate, or pgvector)
2. Embed your resume, project docs, blogs, etc.
3. On each chat message:
   - Embed the user query
   - Retrieve top-k relevant chunks
   - Inject them into the Claude system prompt
4. Replace the static `SYSTEM_PROMPT` in `index.html` with a dynamic one from your backend

This is the same RAG architecture Kashyap built at FedEx for the Docs Assistant!

---

## Customisation Checklist

- [ ] Add your Pinterest art images to the gallery section (replace placeholder divs in `#life`)
- [ ] Update GitHub project links when repos are public
- [ ] Add your Cloudflare Worker / proxy URL for the chatbot
- [ ] Add cafe hopping photos to the gallery
- [ ] (Optional) Add a blog section
- [ ] (Optional) Add Google Analytics

---

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--bg` | `#13100d` | Page background |
| `--bg2` | `#1c1712` | Section alt background |
| `--bg3` | `#231e18` | Card backgrounds |
| `--sand` | `#f0e6d3` | Primary text |
| `--sand-muted` | `#b8a98e` | Secondary text |
| `--terracotta` | `#c4714a` | Primary accent |
| `--sage` | `#7a9e7e` | Secondary accent |
| `--cream` | `#f5ede0` | Headings |

---

Built with care. No frameworks, no build step — just craft.
