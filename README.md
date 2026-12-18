# Твоя Кондитерская

Russian-language pastry storefront and interactive cake configurator for browsers and Telegram Mini Apps. The supplied Next.js export runs as static HTML, React chunks, CSS and fonts, with a Node.js Netlify Function for checkout. No frontend compilation is required.

## Local development

Use Node.js 22 or later and Netlify CLI. Run `npm ci`, copy `.env.example` to `.env` and run `netlify dev --port 8889` from the repository root. Open `http://localhost:8889`.

If either `TELEGRAM_BOT_TOKEN` or `ADMIN_CHAT_ID` is blank, checkout validates a sample order without sending it or clearing the cart. Use fictional customer details. For real delivery, use a newly rotated bot token and a destination chat accessible to that bot. `MANAGER_USERNAME` is optional, with or without a leading `@`. Never put credentials in `public/`.

Storefront items alone are available today. Carts containing custom cakes require a date at least two calendar days ahead in Tyumen. For same-day items in a mixed cart, place a separate order.

## Optional Google Sheets catalog

Create a dedicated public tab containing only storefront data. Paste these **exact headers** into row 1, one per column. The second line is an example, not a required product.

```csv
id,title,description,price,weight,category,badge,image_url,available
berry-01,Ягодный бенто,"Ваниль, сливки и малина",45.50,420 г,bento,Хит,,да
```

- `id`: unique, stable identifier (1–80 Latin letters, digits, underscores or hyphens). Never reuse it for a different product. Saved carts use this ID, not the row number.
- `title`, `description`, `weight`: Russian display text. Include the unit in `weight`. The description appears on the card and in the details.
- `price`: positive number without grouping or currency, up to eight integer and two decimal digits. A decimal comma also works. Use plain number formatting in Sheets.
- `category`: use `bento`, `pastries`, `bakery`, `cheesecakes` or `drinks` for the original Russian tabs, or enter a new category label. `all` is reserved.
- `badge` and `image_url`: optional cell values. Use a direct public HTTPS image link. Missing or broken images use the built-in illustrations.
- `available`: `false`, `нет` or `0` (case insensitive) hides the item. Use `true`, `да` or `1` to show it. Blank cells also show the item.

In Google Sheets, choose **File → Share → Publish to web**, select only the catalog tab and **Comma-separated values (.csv)**, then publish. Check that the published URL downloads CSV without signing in. Set `GOOGLE_SHEET_CSV_URL` to that URL, not the editor link. Keep automatic republication enabled. Never include private data in the published tab.

The sheet replaces the ready-made catalog only. Invalid product rows and duplicate IDs after the first valid row are skipped. A sold-out sheet stays empty. Missing configuration, fetch failures, timeouts, missing headers or unreadable CSV use the original `public/shop.js` catalog. `/api/catalog` exposes only storefront data and the currency symbol, with a 60-second Netlify CDN cache. Reload to see updates after Google republishes and the cache expires. Checkout checks current prices and availability again; reload and review the cart if they changed.

## Currency

Set `CURRENCY_SYMBOL` to `Br` for Belarus or `₽` for Russia (default for blank or unsupported values). This changes the symbol on the storefront, cake configurator, cart and Telegram notifications. It does **not** convert amounts or change delivery rules. Set prices in the intended currency, including cake options in `public/shop.js`.

Both settings are optional. Use `.env` locally and restart Netlify Dev after changes. For hosted environments, set the variables for Netlify Functions in the desired deploy contexts and redeploy. No Google credentials are needed.
