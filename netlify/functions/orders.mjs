import shop from '../../public/shop.js';
import { currencySymbol, loadProducts } from '../lib/storefront.mjs';

const { config: bakery, cakePrice, formatDate, fulfillment, clean } = shop;
const { limits } = bakery;
const field = (value, limit) => typeof value === 'string' ? clean(value, limit).replace(/\s+/g, ' ') : '';

function findOption(options, id) {
  const option = options.find(item => item.id === id);
  if (!option) throw new Error('Invalid selection');
  return option;
}

function orderMessage(order, orderId, products) {
  const currency = amount => shop.currency(amount, currencySymbol());
  const { cart, deliveryDate, deliveryMethod } = order;
  const { customCakes, catalogItems } = cart;
  if (!Array.isArray(customCakes) || !Array.isArray(catalogItems) || !(customCakes.length + catalogItems.length)) return;
  const { custom, minimum } = fulfillment(cart);
  if (typeof deliveryDate !== 'string' || !formatDate(deliveryDate) ||
      new Date(deliveryDate).toISOString().slice(0, 10) !== deliveryDate ||
      (custom ? deliveryDate < minimum : deliveryDate !== minimum)) return;

  const name = field(order.customerName, limits.nameMaxLength);
  const contact = field(order.contact, limits.contactMaxLength);
  const address = field(order.deliveryAddress, 220);
  const comment = field(order.comment, limits.commentMaxLength);
  if (name.length < limits.nameMinLength || contact.length < 3 ||
      !['delivery', 'pickup'].includes(deliveryMethod) || (deliveryMethod === 'delivery' && address.length < 4)) return;

  const lines = [`Заказ № ${orderId} · ${bakery.brand.name}`, '⏳ ОЖИДАЕТ СОГЛАСОВАНИЯ', '', 'Состав заказа:'];
  let total = 0;
  for (const { selection, quantity } of customCakes) {
    if (!Number.isInteger(quantity) || quantity < 1 || !Array.isArray(selection.decorIds)) return;
    const tier = findOption(bakery.tiers, selection.tierId);
    const coating = findOption(bakery.coatings, selection.coatingId);
    const filling = findOption(bakery.fillings, selection.fillingId);
    const decor = selection.decorIds.map(id => findOption(bakery.decors, id).name);
    const cost = cakePrice(selection) * quantity;
    total += cost;
    lines.push('', `Торт на заказ: ${tier.name} (${tier.weight}) × ${quantity} — ${currency(cost)}`,
      `Покрытие: ${coating.name}`, `Начинка: ${filling.name}`, `Декор: ${decor.join(', ') || 'без декора'}`,
      `Надпись: ${field(selection.inscription, limits.inscriptionMaxLength) || 'нет'}`);
  }
  if (catalogItems.length) lines.push('', 'С витрины:');
  for (const { productId, quantity } of catalogItems) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 30) return;
    const product = findOption(products, productId);
    total += product.price * quantity;
    lines.push(`${product.name} (${product.weightOrVolume}) × ${quantity} — ${currency(product.price * quantity)}`);
  }
  if (order.totalPrice !== undefined && Math.round(total * 100) !== Math.round(order.totalPrice * 100)) {
    throw new CatalogChanged();
  }
  lines.push('', `Итого: ${currency(total)}`, `Клиент: ${name}`, `Контакт: ${contact}`,
    deliveryMethod === 'delivery' ? `Доставка: ${address}` : `Самовывоз в г. ${bakery.legal.city}`,
    `Дата получения: ${formatDate(deliveryDate)}`);
  if (comment) lines.push(`Комментарий: ${comment}`);
  if (order.referenceImageUrl) {
    const link = new URL(order.referenceImageUrl);
    if (link.protocol !== 'https:' || link.username || link.password) return;
    lines.push(`Фото: ${link.href}`);
  }
  const amount = Math.round(total * 100);
  if (!Number.isSafeInteger(amount) || amount <= 0) return;
  return { message: lines.join('\n'), amount };
}

class CatalogChanged extends Error {}

export async function notify(token, method, data) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST', body: data, signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error('Notification failed');
  return result.result;
}

export default function orders(request) {
  return checkout(request);
}

export async function checkout(request, invoice = false) {
  const fail = (errorMessage, status = 400) => Response.json({ ok: false, errorMessage }, { status });
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.ADMIN_CHAT_ID?.trim();
  const demo = !token || !chat;
  if (request.method === 'GET') {
    return Response.json({ demo: demo || !process.env.PAYMENT_PROVIDER_TOKEN?.trim() }, { headers: { 'Cache-Control': 'no-store' } });
  }
  if (request.method !== 'POST' || !request.headers.get('content-type')?.startsWith('application/json')) {
    return fail('Неверный формат запроса.');
  }
  const manager = process.env.MANAGER_USERNAME?.trim().replace(/^@/, '') || '';

  const orderId = `ТК-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const details = { orderId, manager: /^[a-zA-Z0-9_]{5,32}$/.test(manager) ? `@${manager}` : '' };
  let receipt, photo, simulation;
  try {
    const order = await request.json();
    const products = order.cart?.catalogItems?.length ? await loadProducts() : [];
    if (order.cart?.catalogItems?.some(item => !products.some(product => product.id === item.productId)) ||
        (order.currencySymbol && order.currencySymbol !== currencySymbol())) {
      throw new CatalogChanged();
    }
    simulation = !invoice && order.demo === true;
    receipt = orderMessage(order, orderId, products);
    if (order.referenceImageDataUrl) {
      const image = order.referenceImageDataUrl;
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image) || image.length > 2000100) return fail('Выберите другое фото.');
      photo = new FormData();
      photo.set('chat_id', chat);
      photo.set('caption', `Фото к заказу № ${orderId}`);
      photo.set('photo', new Blob([Buffer.from(image.split(',')[1], 'base64')], { type: 'image/jpeg' }), 'reference.jpg');
    }
  } catch (error) {
    if (error instanceof CatalogChanged) return fail('Витрина изменилась. Обновите страницу и проверьте корзину.', 409);
    return fail('Проверьте состав заказа и данные для связи.');
  }
  if (!receipt) return fail('Проверьте корзину, дату получения и контактные данные.');
  if (receipt.message.length > 4000) return fail('Заказ слишком большой. Разделите его на несколько заказов.');
  if (demo || simulation) return Response.json({ ok: true, ...details, demo: true });
  let photoFailed = false;
  const data = new URLSearchParams({ chat_id: chat, disable_web_page_preview: 'true' });
  if (photo) {
    try {
      const uploaded = await notify(token, 'sendPhoto', photo);
      data.set('reply_parameters', JSON.stringify({ message_id: uploaded.message_id }));
      if (/^-100\d+$/.test(chat)) receipt.message += `\nФото: https://t.me/c/${chat.slice(4)}/${uploaded.message_id}`;
    } catch { photoFailed = true; }
  }
  try {
    data.set('text', receipt.message);
    const sent = await notify(token, 'sendMessage', data);
    if (invoice) return { ...details, photoFailed, amount: receipt.amount, messageId: sent.message_id };
  } catch {
    return fail('Не удалось отправить заказ. Попробуйте ещё раз позже.', 502);
  }
  return Response.json({ ok: true, ...details, photoFailed });
}

export const config = {
  path: '/api/orders',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip'] },
};
