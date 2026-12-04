# Amzilek Nigeria Limited website

React + Vite site built on the Consultez template, rebranded for Amzilek.

## Run
npm install
npm run dev      # local dev
npm run build    # production build -> dist/

Deploys as-is to Vercel (vercel.json handles SPA routes).

## Where to edit
- src/data/site.js: company details, nav, services, products, FAQs, mission/vision
- src/data/images.js: swap the illustrations for real photos here
- src/assets/css/amzilek.css: brand colours and all custom styling
- Contact form: set `contactEndpoint` in site.js (Formspree / Web3Forms / Laravel API).
  If it's empty, the form opens the visitor's email app addressed to the company email.

## Pages
/ · /about · /services (anchors: #export #import #logistics #more) · /products · /contact · 404
