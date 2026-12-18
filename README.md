# Твоя Кондитерская

Russian-language pastry storefront and interactive cake configurator for browsers and Telegram Mini Apps. The supplied Next.js export runs as static HTML, React chunks, CSS and fonts, with a Node.js Netlify Function for checkout. No frontend compilation is required.

## Local development

Use Node.js 22 or later and Netlify CLI. Run `npm ci`, copy `.env.example` to `.env` and run `netlify dev --port 8889` from the repository root. Open `http://localhost:8889`.

Regular browsers and Mini Apps without `PAYMENT_PROVIDER_TOKEN` use demo checkout. It validates a sample order without charging, notifying the bakery or clearing the cart. Use fictional customer details. Never put credentials in `public/`.

## Telegram Payments checklist

1. Use a dedicated bot. Set `TELEGRAM_BOT_TOKEN`, `ADMIN_CHAT_ID` (a chat the bot can send messages and photos to) and optionally `MANAGER_USERNAME` with or without `@`.
2. Choose a matching pair: `CURRENCY_CODE=RUB` and `CURRENCY_SYMBOL=₽` (default, YooKassa / T-Bank), or `CURRENCY_CODE=BYN` and `CURRENCY_SYMBOL=Br` (bePaid / WebPay). Confirm the provider supports Telegram Payments for the merchant and currency in BotFather. A bank API key is not a Telegram provider token. Review all prices; no conversion takes place.
3. Set a random `TELEGRAM_WEBHOOK_SECRET` and register the bot's `setWebhook` with the same `secret_token`, the public HTTPS URL ending in `/api/payment-update`, and `allowed_updates` including `pre_checkout_query` and `message`. A login-protected preview cannot receive Telegram updates. Registering a webhook replaces the bot's previous webhook.
4. Set `PAYMENT_PROVIDER_TOKEN` from BotFather in the intended Functions context. Test in Telegram with a test provider before switching to live credentials. Verify the total, photo, cancellation and successful payment in the admin chat.

The itemized receipt is sent **before** opening the invoice. Cancellation or failure leaves it awaiting agreement. Only a Telegram `successful_payment` update sends a paid reply to that receipt; never fulfill from the browser screen alone. New pre-checkout requests expire after 15 minutes. This stateless flow does not deduplicate repeated updates or invoice payments; reconcile by order ID and provider transaction before fulfillment. Uploaded photos are linked by Telegram reply, with a direct message link in supergroups.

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

Use `.env` locally and restart Netlify Dev after changes. For hosted environments, set the variables for Netlify Functions in the desired deploy contexts and redeploy. No Google credentials are needed.
