# Architecture

- `public/` is the supplied precompiled Next.js export, not a Next.js source tree. `index.html` loads `shop.js` before the asynchronous chunks. Keep the exported asset paths stable.
- `public/shop.js` shares catalog, pricing and Tyumen calendar rules between the browser global and CommonJS. It is public; keep all secrets out of it.
- `public/assets/static/chunks/app/page-6b6c7ec34396c1de.js` contains the formatted React page. Keep Russian labels and the exported CSS classes. Preserve the original cake selections and cart storage format. Avoid modifying vendor chunks.
- `netlify/functions/orders.mjs` handles `/api/orders`. GET reports demo status only. POST validates dates and recalculates prices before notifying Telegram. Do not log customer data or configuration. Never report a demo order as accepted.
- Use descriptive names for new code. Check ready-only, custom-only and mixed checkout, including a browser without Telegram and an injected Mini App user. Use demo settings for local checks.
