# Appscrip-task-Niranjan (Product Listing Page)

This is a responsive Product Listing Page (PLP) built using **Next.js (React)** based on the given Figma design.  
The page demonstrates clean structure, SEO-friendly code, responsiveness, and awareness of Server-Side Rendering (SSR).

## Overview
- Implemented using **HTML, CSS, and React (Next.js)**.
- Structured with reusable components like `Header`, `Filters`, `ProductGrid`, and `ProductCard`.
- SEO tags and structured data are included.
- The layout adjusts for desktop, tablet, and mobile views.

## Rendering Approach
This build uses **Next.js static export** so it can be easily hosted on **Netlify** (as per the assignment instructions).  
I am aware of **Server-Side Rendering (SSR)** and can use it with `getServerSideProps`, but for hosting convenience and speed, this version uses static export.

## Features
- Responsive design (CSS Grid and media queries).
- Basic filters and product display using Fake Store API data.
- SEO optimized:
  - Page title and meta description
  - H1 & H2 tags
  - JSON-LD schema for products
  - `alt` text and SEO-friendly filenames for images

## Run Locally
```bash
npm install
npm run build
npm run export
```

The static build will be available in the `out` folder.  
You can deploy this folder directly to [Netlify](https://www.netlify.com/) using drag-and-drop or Git-based deploy.

## Hosting Steps (Netlify)
1. Push this project to a **public GitHub repo** named `Appscrip-task-Niranjan`.
2. Go to [Netlify](https://www.netlify.com/), click **“Add new site → Import from GitHub”**.
3. Set build command as `npm run build && npm run export`.
4. Set publish directory to `out/`.
5. Deploy and share the live link.

## Notes
- Product data is loaded from the Fake Store API.
- Images and descriptions are used as provided by the API.
- DOM size is kept minimal with semantic tags.

---
**Author:** Niranjan  
**Task:** Appscrip Frontend Assignment
