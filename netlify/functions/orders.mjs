import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import shop from '../../public/shop.js';
import { currencySymbol, loadProducts } from '../lib/storefront.mjs';

const { config: bakery, cakePrice, formatDate, fulfillment, clean } = shop;
const { limits } = bakery;

const MAX_ORDER_BYTES = 2_200_000;
const MAX_CART_ROWS = 100;
const MAX_QUANTITY = 30;
const MAX_INIT_DATA_LENGTH = 8192;
const MAX_AUTH_AGE_SECONDS = 3600;
const MAX_AUTH_FUTURE_SECONDS = 300;
const MAX_IMAGE_DATA_URL_LENGTH = 2_000_100;
const MAX_MESSAGE_LENGTH = 4000;
const MAX_LEAD_DAYS = 366;
const DAY_MS = 86_400_000;
const DEMO_ORDER_ID = 'DEMO';

const MSG_FORMAT = 'Неверный формат запроса.';
const MSG_TOO_LARGE = 'Заказ слишком большой. Уберите фото или разделите заказ на несколько.';
const MSG_COMPOSITION = 'Проверьте состав заказа и данные для связи.';
const MSG_FIELDS = 'Проверьте корзину, дату получения и контактные данные.';
const MSG_PHOTO = 'Выберите другое фото.';
const MSG_UNAUTHORIZED = 'Не удалось подтвердить сеанс Telegram. Откройте приложение из Telegram и повторите.';
const MSG_EXPIRED = 'Сеанс Telegram устарел. Закройте и снова откройте приложение, затем повторите заказ.';

const RESPONSE_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

const reply = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { ...RESPONSE_HEADERS, ...headers } });
const fail = (errorMessage, status = 400, headers = {}) =>
  reply({ ok: false, errorMessage }, status, headers);

class OrderError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

class CatalogChanged extends OrderError {
  constructor() {
    super('Витрина изменилась. Обновите страницу и проверьте корзину.', 409);
  }
}

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const validQuantity = value => Number.isInteger(value) && value >= 1 && value <= MAX_QUANTITY;
const option = (list, id) => (typeof id === 'string' ? list.find(item => item.id === id) : undefined);

// Короткий однострочный текст без управляющих символов, "<" и ">", обрезанный по лимиту.
const field = (value, limit) => {
  if (typeof value !== 'string') return '';
  return clean(value.replace(/\s+/g, ' '), limit).replace(/\s+/g, ' ').trim();
};

/* ---------- Проверка подписи Telegram initData ---------- */

export function verifyTelegramInitData(raw, botToken, now = Date.now()) {
  if (typeof raw !== 'string' || !raw || raw.length > MAX_INIT_DATA_LENGTH ||
      typeof botToken !== 'string' || !botToken) {
    return { ok: false, reason: 'missing' };
  }
  let params;
  try {
    params = new URLSearchParams(raw);
  } catch {
    return { ok: false, reason: 'format' };
  }
  const keys = [...params.keys()];
  if (new Set(keys).size !== keys.length) return { ok: false, reason: 'format' };
  const hash = params.get('hash') ?? '';
  if (!/^[a-f0-9]{64}$/i.test(hash)) return { ok: false, reason: 'format' };

  const dataCheckString = [...params.entries()]
    .filter(([key]) => key !== 'hash')
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');
  const secret = createHmac('sha256', 'WebAppData').update(botToken).digest();
  const expected = createHmac('sha256', secret).update(dataCheckString).digest();
  const actual = Buffer.from(hash, 'hex');
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return { ok: false, reason: 'hash' };
  }

  const authRaw = params.get('auth_date') ?? '';
  if (!/^\d{1,12}$/.test(authRaw)) return { ok: false, reason: 'format' };
  const age = Math.floor(now / 1000) - Number(authRaw);
  if (age > MAX_AUTH_AGE_SECONDS) return { ok: false, reason: 'expired' };
  if (age < -MAX_AUTH_FUTURE_SECONDS) return { ok: false, reason: 'format' };

  let user = null;
  try { user = JSON.parse(params.get('user') ?? ''); } catch { user = null; }
  if (!isRecord(user) || !Number.isSafeInteger(user.id) || user.id <= 0) {
    return { ok: false, reason: 'user' };
  }
  const username = typeof user.username === 'string' && /^[A-Za-z0-9_]{5,32}$/.test(user.username)
    ? user.username
    : '';
  return { ok: true, user: { id: user.id, username }, authDate: Number(authRaw) };
}

/* ---------- Чтение тела запроса с потоковым лимитом ---------- */

export async function readOrderPayload(request) {
  const type = request.headers.get('content-type')?.toLowerCase() ?? '';
  if (!/^application\/json(?:\s*;|$)/.test(type)) throw new OrderError(MSG_FORMAT, 400);
  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_ORDER_BYTES) throw new OrderError(MSG_TOO_LARGE, 413);
  if (!request.body) throw new OrderError(MSG_FORMAT, 400);

  const chunks = [];
  let size = 0;
  try {
    const reader = request.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_ORDER_BYTES) {
        await reader.cancel().catch(() => {});
        throw new OrderError(MSG_TOO_LARGE, 413);
      }
      chunks.push(value);
    }
    const text = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks));
    const payload = JSON.parse(text);
    if (!isRecord(payload)) throw new Error('Invalid payload');
    return payload;
  } catch (error) {
    if (error instanceof OrderError) throw error;
    throw new OrderError(MSG_FORMAT, 400);
  }
}

/* ---------- Проверка торта, даты и заказа ---------- */

export function validCakeSelection(selection) {
  if (!isRecord(selection)) return null;
  const { tierId, coatingId, fillingId, decorIds, inscription } = selection;
  if (!option(bakery.tiers, tierId) || !option(bakery.coatings, coatingId) ||
      !option(bakery.fillings, fillingId)) {
    return null;
  }
  if (!Array.isArray(decorIds) || decorIds.length > bakery.decors.length) return null;
  const decor = [];
  for (const id of decorIds) {
    if (!option(bakery.decors, id) || decor.includes(id)) return null;
    decor.push(id);
  }
  if (inscription !== undefined && inscription !== null && typeof inscription !== 'string') return null;
  return {
    tierId,
    coatingId,
    fillingId,
    decorIds: decor,
    inscription: field(inscription ?? '', limits.inscriptionMaxLength),
  };
}

export function validDeliveryDate(value, cart) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value || !formatDate(value)) {
    return false;
  }
  const { custom, minimum } = fulfillment(cart);
  if (!custom) return value === minimum;
  const minimumTime = Date.parse(`${minimum}T00:00:00Z`);
  return value >= minimum && time <= minimumTime + MAX_LEAD_DAYS * DAY_MS;
}

function validReferenceImage(image) {
  if (image === undefined || image === null || image === '') return '';
  if (typeof image !== 'string' || image.length > MAX_IMAGE_DATA_URL_LENGTH ||
      !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image) ||
      !image.startsWith('data:image/jpeg;base64,/9j/')) {
    throw new OrderError(MSG_PHOTO, 400);
  }
  return image;
}

function validReferenceUrl(value) {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value !== 'string' || value.length > 2000) throw new OrderError(MSG_FIELDS);
  let link;
  try { link = new URL(value); } catch { throw new OrderError(MSG_FIELDS); }
  if (link.protocol !== 'https:' || link.username || link.password) throw new OrderError(MSG_FIELDS);
  return link.href;
}

export function validateOrderPayload(order, products = []) {
  if (!isRecord(order)) throw new OrderError(MSG_COMPOSITION);
  if (order.currencySymbol && order.currencySymbol !== currencySymbol()) throw new CatalogChanged();

  const { cart } = order;
  if (!isRecord(cart) || !Array.isArray(cart.customCakes) || !Array.isArray(cart.catalogItems)) {
    throw new OrderError(MSG_FIELDS);
  }
  const rows = cart.customCakes.length + cart.catalogItems.length;
  if (rows < 1 || rows > MAX_CART_ROWS) throw new OrderError(MSG_FIELDS);

  let amount = 0;
  const cakes = [];
  for (const row of cart.customCakes) {
    if (!isRecord(row) || !validQuantity(row.quantity)) throw new OrderError(MSG_COMPOSITION);
    const selection = validCakeSelection(row.selection);
    if (!selection) throw new OrderError(MSG_COMPOSITION);
    const unit = cakePrice(selection);
    if (!Number.isFinite(unit) || unit <= 0) throw new OrderError(MSG_COMPOSITION);
    const cents = Math.round(unit * 100) * row.quantity;
    amount += cents;
    cakes.push({
      selection,
      quantity: row.quantity,
      cents,
      tier: option(bakery.tiers, selection.tierId),
      coating: option(bakery.coatings, selection.coatingId),
      filling: option(bakery.fillings, selection.fillingId),
      decor: selection.decorIds.map(id => option(bakery.decors, id).name),
    });
  }

  const byId = new Map(products.map(product => [product.id, product]));
  const seen = new Set();
  const items = [];
  for (const row of cart.catalogItems) {
    if (!isRecord(row) || typeof row.productId !== 'string' || !validQuantity(row.quantity) ||
        seen.has(row.productId)) {
      throw new OrderError(MSG_COMPOSITION);
    }
    seen.add(row.productId);
    const product = byId.get(row.productId);
    if (!product) throw new CatalogChanged();
    if (!Number.isFinite(product.price) || product.price <= 0) throw new CatalogChanged();
    const cents = Math.round(product.price * 100) * row.quantity;
    amount += cents;
    items.push({ product, quantity: row.quantity, cents });
  }
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new OrderError(MSG_FIELDS);

  if (order.totalPrice !== undefined) {
    if (typeof order.totalPrice !== 'number' || !Number.isFinite(order.totalPrice)) {
      throw new OrderError(MSG_FIELDS);
    }
    if (Math.round(order.totalPrice * 100) !== amount) throw new CatalogChanged();
  }

  const normalizedCart = {
    customCakes: cakes.map(({ selection, quantity }) => ({ selection, quantity })),
    catalogItems: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
  };
  if (!validDeliveryDate(order.deliveryDate, normalizedCart)) throw new OrderError(MSG_FIELDS);

  const customerName = field(order.customerName, limits.nameMaxLength);
  const contact = field(order.contact, limits.contactMaxLength);
  const deliveryAddress = field(order.deliveryAddress, 220);
  const comment = field(order.comment, limits.commentMaxLength);
  const referenceImageName = field(order.referenceImageName, 80);
  const deliveryMethod = order.deliveryMethod;
  if (customerName.length < limits.nameMinLength || contact.length < 3 ||
      !['delivery', 'pickup'].includes(deliveryMethod) ||
      (deliveryMethod === 'delivery' && deliveryAddress.length < 4)) {
    throw new OrderError(MSG_FIELDS);
  }

  return {
    cakes,
    items,
    amount,
    customerName,
    contact,
    deliveryMethod,
    deliveryAddress: deliveryMethod === 'delivery' ? deliveryAddress : '',
    deliveryDate: order.deliveryDate,
    comment,
    referenceImageName,
    referenceImageUrl: validReferenceUrl(order.referenceImageUrl),
    photoDataUrl: validReferenceImage(order.referenceImageDataUrl),
  };
}

/* ---------- Текст для менеджера (обычный текст, без parse_mode) ---------- */

function orderMessage(order, orderId, user) {
  const money = cents => shop.currency(cents / 100, currencySymbol());
  const lines = [`Заказ № ${orderId} · ${bakery.brand.name}`, '⏳ ОЖИДАЕТ СОГЛАСОВАНИЯ', '', 'Состав заказа:'];
  for (const { selection, quantity, cents, tier, coating, filling, decor } of order.cakes) {
    lines.push('',
      `Торт на заказ: ${tier.name} (${tier.weight}) × ${quantity} — ${money(cents)}`,
      `Покрытие: ${coating.name}`,
      `Начинка: ${filling.name}`,
      `Декор: ${decor.join(', ') || 'без декора'}`,
      `Надпись: ${selection.inscription || 'нет'}`);
  }
  if (order.items.length) lines.push('', 'С витрины:');
  for (const { product, quantity, cents } of order.items) {
    lines.push(`${product.name} (${product.weightOrVolume}) × ${quantity} — ${money(cents)}`);
  }
  lines.push('',
    `Итого: ${money(order.amount)}`,
    `Клиент: ${order.customerName}`,
    `Контакт: ${order.contact}`);
  if (user) lines.push(`Telegram: ${user.username ? `@${user.username} · ` : ''}ID ${user.id}`);
  lines.push(
    order.deliveryMethod === 'delivery'
      ? `Доставка: ${order.deliveryAddress}`
      : `Самовывоз в г. ${bakery.legal.city}`,
    `Дата получения: ${formatDate(order.deliveryDate)}`);
  if (order.comment) lines.push(`Комментарий: ${order.comment}`);
  if (order.referenceImageUrl) lines.push(`Фото: ${order.referenceImageUrl}`);
  return lines.join('\n');
}

/* ---------- Telegram Bot API ---------- */

export async function notify(token, method, data) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST', body: data, signal: AbortSignal.timeout(15000),
  });
  let result = null;
  try { result = await response.json(); } catch { result = null; }
  if (!response.ok || !result?.ok) {
    throw new Error(`Telegram ${method} failed: ${result?.error_code ?? response.status}`);
  }
  return result.result;
}

/* ---------- Оформление заказа ---------- */

function authFailure(result) {
  return fail(result.reason === 'expired' ? MSG_EXPIRED : MSG_UNAUTHORIZED, 401);
}

function errorResponse(error) {
  if (error instanceof OrderError) return fail(error.message, error.status);
  console.error('orders: unexpected error', error?.name);
  return fail(MSG_COMPOSITION);
}

export default function orders(request) {
  return checkout(request);
}

export async function checkout(request, invoice = false) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.ADMIN_CHAT_ID?.trim();
  const configured = Boolean(token && chat);

  if (request.method === 'GET') {
    return reply({ demo: !configured || !process.env.PAYMENT_PROVIDER_TOKEN?.trim() });
  }
  if (request.method !== 'POST') return fail(MSG_FORMAT, 405, { Allow: 'GET, POST' });
  if (invoice && !configured) return fail('Онлайн-оплата пока не настроена.', 503);

  const verify = () => verifyTelegramInitData(request.headers.get('x-telegram-init-data') ?? '', token);

  // Счёт всегда относится к реальному заказу: сеанс проверяем до чтения тела.
  let user = null;
  if (invoice) {
    const auth = verify();
    if (!auth.ok) return authFailure(auth);
    user = auth.user;
  }

  let order;
  try {
    order = await readOrderPayload(request);
  } catch (error) {
    return errorResponse(error);
  }

  if (invoice && order.demo === true) return fail('Демонстрационный заказ нельзя оплатить.', 400);

  // Реальная отправка менеджеру: бот настроен и это не демонстрационный заказ.
  const real = configured && (invoice || order.demo !== true);
  if (real && !user) {
    const auth = verify();
    if (!auth.ok) return authFailure(auth);
    user = auth.user;
  }

  const manager = process.env.MANAGER_USERNAME?.trim().replace(/^@/, '') || '';
  const managerLabel = /^[a-zA-Z0-9_]{5,32}$/.test(manager) ? `@${manager}` : '';
  const orderId = real ? `ТК-${randomUUID().slice(0, 8).toUpperCase()}` : DEMO_ORDER_ID;
  const details = { orderId, manager: managerLabel };

  let validated;
  try {
    const rows = order.cart?.catalogItems;
    const products = Array.isArray(rows) && rows.length ? await loadProducts() : [];
    validated = validateOrderPayload(order, products);
  } catch (error) {
    return errorResponse(error);
  }

  const receipt = orderMessage(validated, orderId, real ? user : null);
  if (receipt.length > MAX_MESSAGE_LENGTH) {
    return fail('Заказ слишком большой. Разделите его на несколько заказов.');
  }

  // Демонстрация: ничего не отправляем и не выдаём за принятый заказ.
  if (!real) return reply({ ok: true, ...details, demo: true });

  let text = receipt;
  let photoFailed = false;
  const data = new URLSearchParams({ chat_id: chat, disable_web_page_preview: 'true' });
  if (validated.photoDataUrl) {
    try {
      const photo = new FormData();
      photo.set('chat_id', chat);
      photo.set('caption', `Фото к заказу № ${orderId}${validated.referenceImageName ? `\nФайл: ${validated.referenceImageName}` : ''}`);
      photo.set('photo', new Blob([Buffer.from(validated.photoDataUrl.split(',')[1], 'base64')], { type: 'image/jpeg' }), 'reference.jpg');
      const uploaded = await notify(token, 'sendPhoto', photo);
      data.set('reply_parameters', JSON.stringify({ message_id: uploaded.message_id }));
      if (/^-100\d+$/.test(chat)) text += `\nФото: https://t.me/c/${chat.slice(4)}/${uploaded.message_id}`;
    } catch {
      photoFailed = true;
    }
  }

  try {
    data.set('text', text);
    const sent = await notify(token, 'sendMessage', data);
    if (invoice) return { ...details, photoFailed, amount: validated.amount, messageId: sent.message_id };
  } catch (error) {
    console.error('orders: sendMessage failed', error?.message);
    return fail('Не удалось отправить заказ. Попробуйте ещё раз позже.', 502);
  }
  return reply({ ok: true, ...details, photoFailed });
}

export const config = {
  path: '/api/orders',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip'] },
};
