# Akanksha Mahamuni · Portfolio

Personal portfolio: **https://aakankshamahamuni.github.io/Website/**

A static site (plain HTML, CSS and JavaScript, no build step) with **Hazel**, a scripted portfolio guide that
answers questions from the CV. No AI, no server, no tracking, and no requests to other sites (fonts are
self-hosted).

## Run locally

```bash
python3 -m http.server 5510
# open http://127.0.0.1:5510
```

## Edit

| To change… | Edit |
|---|---|
| Any fact: experience, work, skills, contact links | `assets/js/content.js` (the page and Hazel both read from it) |
| Hazel's answers | `assets/js/hazel.js` (the `INTENTS` list) |
| Colours, fonts, layout | `assets/css/style.css` (colours are the variables at the top) |
| The squirrel drawing | `assets/js/hazel-art.js` |

Edits pushed to `main` go live automatically through GitHub Pages.
