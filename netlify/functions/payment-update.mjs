import { createHash, timingSafeEqual } from 'node:crypto';
import { notify } from './orders.mjs';

const MAX_BODY_BYTES = 256 * 1024;
const INVOICE_TTL_MS = 15 * 60_000;
const CLOCK_SKEW_MS = 60_000;
const ORDER_ID = /^ТК-[A-F0-9]{8}$/;
const HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

const respond = (status = 200) => new Response(null, { status, headers: HEADERS });

const digest = value => createHash('sha256').update(String(value)).digest();
const sameSecret = (actual, expected) => timingSafeEqual(digest(actual), digest(expected));

class BodyError extends Error {}

async function readUpdate(request) {
  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) throw new BodyError('too large');
  if (!request.body) throw new BodyError('empty');
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => {});
      throw new BodyError('too large');
    }
    chunks.push(value);
  }
  try {
    const update = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)));
    if (update === null || typeof update !== 'object' || Array.isArray(update)) throw new Error('shape');
    return update;
  } catch {
    throw new BodyError('invalid');
  }
}

// invoice_payload = [orderId, messageId, amount, currency, createdAt]
function parsePayload(raw) {
  if (typeof raw !== 'string' || !raw || raw.length > 256) return null;
  let data;
  try { data = JSON.parse(raw); } catch { return null; }
  if (!Array.isArray(data) || data.length !== 5) return null;
  const [orderId, messageId, amount, currency, created] = data;
  if (typeof orderId !== 'string' || !ORDER_ID.test(orderId) ||
      !Number.isSafeInteger(messageId) || messageId <= 0 ||
      !Number.isSafeInteger(amount) || amount <= 0 ||
      typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency) ||
      !Number.isFinite(created)) {
    return null;
  }
  return { orderId, messageId, amount, currency, created };
}

const matches = (payload, payment) =>
  payload !== null && payload.amount === payment.total_amount && payload.currency === payment.currency;

export default async function paymentUpdate(request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  if (request.method !== 'POST' || !secret ||
      !sameSecret(request.headers.get('x-telegram-bot-api-secret-token') ?? '', secret)) {
    return respond(403);
  }

  let update;
  try {
    update = await readUpdate(request);
  } catch (error) {
    return respond(error instanceof BodyError && error.message === 'too large' ? 413 : 400);
  }

  const query = update.pre_checkout_query;
  const payment = query ?? update.message?.successful_payment;
  if (!payment || typeof payment !== 'object') return respond();

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.ADMIN_CHAT_ID?.trim();
  if (!token || !chat) return respond(503);

  const payload = parsePayload(payment.invoice_payload);
  const valid = matches(payload, payment);

  try {
    if (query) {
      const expectedCurrency = process.env.CURRENCY_CODE?.trim().toUpperCase() || 'RUB';
      const age = valid ? Date.now() - payload.created : Infinity;
      const ok = valid &&
        payload.currency === expectedCurrency &&
        age >= -CLOCK_SKEW_MS && age < INVOICE_TTL_MS &&
        Boolean(process.env.PAYMENT_PROVIDER_TOKEN?.trim());
      await notify(token, 'answerPreCheckoutQuery', new URLSearchParams({
        pre_checkout_query_id: String(query.id),
        ok: String(ok),
        ...(!ok && { error_message: 'Счёт недействителен. Оформите заказ заново.' }),
      }));
    } else if (valid) {
      await notify(token, 'sendMessage', new URLSearchParams({
        chat_id: chat,
        text: `Заказ № ${payload.orderId}\n✅ ОПЛАЧЕНО ОНЛАЙН\nИтого: ${(payload.amount / 100).toFixed(2)} ${payload.currency}`,
        reply_parameters: JSON.stringify({ message_id: payload.messageId, allow_sending_without_reply: true }),
      }));
    }
    return respond();
  } catch (error) {
    console.error('payment-update: Telegram request failed', error?.message);
    return respond(502);
  }
}

export const config = { path: '/api/payment-update' };
