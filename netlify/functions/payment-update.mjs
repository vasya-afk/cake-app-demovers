import { notify } from './orders.mjs';

export default async function paymentUpdate(request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  if (request.method !== 'POST' || !secret || request.headers.get('x-telegram-bot-api-secret-token') !== secret) {
    return new Response(null, { status: 403 });
  }
  const update = await request.json();
  const query = update.pre_checkout_query;
  const payment = query || update.message?.successful_payment;
  if (!payment) return new Response();
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.ADMIN_CHAT_ID?.trim();
  let payload;
  try { payload = JSON.parse(payment.invoice_payload); } catch { payload = null; }
  const [orderId, messageId, amount, currency, created] = Array.isArray(payload) ? payload : [];
  const valid = /^ТК-[A-F0-9]{8}$/.test(orderId) && Number.isInteger(messageId) &&
    amount === payment.total_amount && currency === payment.currency;
  try {
    if (query) {
      const ok = valid && Date.now() - created < 15 * 60_000 && !!process.env.PAYMENT_PROVIDER_TOKEN?.trim();
      await notify(token, 'answerPreCheckoutQuery', new URLSearchParams({
        pre_checkout_query_id: query.id, ok: String(ok),
        ...(!ok && { error_message: 'Счёт недействителен. Оформите заказ заново.' }),
      }));
    } else if (valid) {
      await notify(token, 'sendMessage', new URLSearchParams({
        chat_id: chat, text: `Заказ № ${orderId}\n✅ ОПЛАЧЕНО ОНЛАЙН\nИтого: ${(amount / 100).toFixed(2)} ${currency}`,
        reply_parameters: JSON.stringify({ message_id: messageId, allow_sending_without_reply: true }),
      }));
    }
    return new Response();
  } catch {
    return new Response(null, { status: 502 });
  }
}

export const config = { path: '/api/payment-update' };
