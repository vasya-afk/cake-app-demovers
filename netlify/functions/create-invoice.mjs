import { checkout, notify } from './orders.mjs';
import { currencySymbol } from '../lib/storefront.mjs';

export default async function createInvoice(request) {
  if (request.method !== 'POST') return new Response(null, { status: 405 });
  const provider = process.env.PAYMENT_PROVIDER_TOKEN?.trim();
  if (!provider) return Response.json({ ok: true, demo: true });
  const currency = process.env.CURRENCY_CODE?.trim().toUpperCase() || 'RUB';
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token || !process.env.ADMIN_CHAT_ID?.trim() || !process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ||
      currency !== (currencySymbol() === 'Br' ? 'BYN' : 'RUB')) {
    return Response.json({ ok: false, errorMessage: 'Онлайн-оплата пока не настроена.' }, { status: 503 });
  }
  const receipt = await checkout(request, true);
  if (receipt instanceof Response) return receipt;
  const { amount, messageId, ...details } = receipt;
  const title = `Заказ № ${details.orderId}`;
  try {
    const invoiceUrl = await notify(token, 'createInvoiceLink', new URLSearchParams({
      title, description: 'Твоя Кондитерская · ' + title,
      payload: JSON.stringify([details.orderId, messageId, amount, currency, Date.now()]),
      currency, provider_token: provider, prices: JSON.stringify([{ label: title, amount }]),
    }));
    return Response.json({ ok: true, invoiceUrl, ...details });
  } catch {
    return Response.json({ ok: false, errorMessage: `${title} отправлен, но счёт не создан. Свяжитесь с менеджером.` }, { status: 502 });
  }
}

export const config = {
  path: '/api/create-invoice',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip'] },
};
