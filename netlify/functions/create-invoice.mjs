import { checkout, notify } from './orders.mjs';
import { currencySymbol } from '../lib/storefront.mjs';

const MAX_PAYLOAD_BYTES = 128;
const HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

const reply = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { ...HEADERS, ...headers } });

export default async function createInvoice(request) {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { ...HEADERS, Allow: 'POST' } });
  }

  // Без платёжного провайдера приложение работает в демо-режиме.
  const provider = process.env.PAYMENT_PROVIDER_TOKEN?.trim();
  if (!provider) return reply({ ok: true, demo: true });

  const currency = process.env.CURRENCY_CODE?.trim().toUpperCase() || 'RUB';
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token || !process.env.ADMIN_CHAT_ID?.trim() || !process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ||
      currency !== (currencySymbol() === 'Br' ? 'BYN' : 'RUB')) {
    return reply({ ok: false, errorMessage: 'Онлайн-оплата пока не настроена.' }, 503);
  }

  // checkout проверяет сеанс Telegram, состав заказа и пересчитывает сумму на сервере.
  let receipt;
  try {
    receipt = await checkout(request, true);
  } catch (error) {
    console.error('create-invoice: checkout failed', error?.name);
    return reply({ ok: false, errorMessage: 'Не удалось оформить заказ. Попробуйте ещё раз позже.' }, 500);
  }
  if (receipt instanceof Response) return receipt;

  const { amount, messageId, ...details } = receipt;
  const title = `Заказ № ${details.orderId}`;

  try {
    if (!Number.isSafeInteger(amount) || amount <= 0 || !Number.isInteger(messageId)) {
      throw new Error('Invalid receipt');
    }
    const payload = JSON.stringify([details.orderId, messageId, amount, currency, Date.now()]);
    if (Buffer.byteLength(payload) > MAX_PAYLOAD_BYTES) throw new Error('Payload too long');

    const invoiceUrl = await notify(token, 'createInvoiceLink', new URLSearchParams({
      title,
      description: `Твоя Кондитерская · ${title}`,
      payload,
      currency,
      provider_token: provider,
      prices: JSON.stringify([{ label: title, amount }]),
    }));
    if (typeof invoiceUrl !== 'string' || !invoiceUrl.startsWith('https://t.me/') || !URL.canParse(invoiceUrl)) {
      throw new Error('Invalid invoice link');
    }
    return reply({ ok: true, invoiceUrl, ...details });
  } catch (error) {
    console.error('create-invoice: invoice not created', error?.message);
    return reply({
      ok: false,
      orderId: details.orderId,
      orderSubmitted: true,
      errorMessage: `${title} отправлен, но счёт не создан. Свяжитесь с менеджером.`,
    }, 502);
  }
}

export const config = {
  path: '/api/create-invoice',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip'] },
};
