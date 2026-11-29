# Hojat Gazestani — Engineering Portfolio & Technical Blog

Source code for my personal engineering portfolio and technical publication platform, live at **[hojat-gazestani.github.io](https://hojat-gazestani.github.io/)**.

Built with **Next.js**, **React**, and **TypeScript** to showcase cloud infrastructure architectures, OpenStack/Ceph deployment guides, SRE practices, and backend engineering projects.

---

## 1. Overview & Features
- **Dynamic Technical Articles:** Markdown-driven technical guides covering OpenStack node preparation, Ceph distributed storage (`RBD`, `CephFS`, `RGW`), Kubernetes, and Linux systems.
- **Project Showcase:** Curated architecture summaries and links to open-source infrastructure automation and Python observability repositories.
- **Static Export & CI/CD:** Optimized for fast static generation and automated deployment via GitHub Pages.

---

## 2. Tech Stack
- **Framework:** Next.js (Static Site Generation / App or Pages Router)
- **Language:** TypeScript, React
- **Content Pipeline:** Markdown / MDX dynamic article parsing
- **Hosting & Delivery:** GitHub Pages

---

## 3. Project Structure
```text
├── src/blogs/            # Existing flat posts (with frontmatter) -> /blogs/
├── src/_notes/           # Notes repo content mounted at build time -> /blogs/category/*
├── src/components/       # Reusable UI, navigation, and article layout components
├── public/               # Static assets, architecture diagrams, and media
├── scripts/              # Sitemap and llms.txt generators (run in CI)
├── next.config.ts        # Static export configuration
├── package.json          # Dependencies and build scripts
├── .github/workflows/    # GitHub Pages deployment workflow
└── README.md             # This file
```
