import { parse } from 'csv-parse/sync';
import shop from '../../public/shop.js';

const headers = ['id', 'title', 'description', 'price', 'weight', 'category', 'badge', 'image_url', 'available'];

export function currencySymbol() {
  return process.env.CURRENCY_SYMBOL?.trim() === 'Br' ? 'Br' : '₽';
}

function parseProducts(csv) {
  const rows = parse(csv, {
    bom: true, trim: true, skip_empty_lines: true, max_record_size: 16000,
    record_delimiter: ['\r\n', '\n', '\r'],
    columns(names) {
      if (names.length !== headers.length || !headers.every(name => names.includes(name))) {
        throw new Error('Invalid catalog headers');
      }
      return names;
    },
  });
  if (!rows.length) throw new Error('Empty catalog');
  const products = [];
  const ids = new Set();
  for (const row of rows) {
    if (['false', 'нет', '0'].includes(row.available.trim().toLowerCase())) continue;
    const price = row.price.trim().replace(',', '.');
    const name = shop.clean(row.title, 120).replace(/\s+/g, ' ');
    const category = shop.clean(row.category, 60);
    const weightOrVolume = shop.clean(row.weight, 40).replace(/\s+/g, ' ');
    if (!/^[\w-]{1,80}$/.test(row.id) || ids.has(row.id) || !name || !category || category === 'all' ||
        !weightOrVolume || !/^\d{1,8}(\.\d{1,2})?$/.test(price) || Number(price) <= 0) continue;
    ids.add(row.id);
    const description = shop.clean(row.description, 2000);
    const image = row.image_url.trim();
    products.push({
      id: `sheet:${row.id}`, name, category, weightOrVolume, price: Number(price),
      shortDescription: description, fullDescription: description, badge: shop.clean(row.badge, 40),
      imageUrl: /^https:\/\//i.test(image) && URL.canParse(image) ? image : '',
      artwork: shop.products.find(product => product.category === category)?.artwork || 'bento-berry',
      allergens: [],
    });
  }
  return products;
}

export async function loadProducts() {
  const url = (process.env.GOOGLE_SHEET_CSV_URL || 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQqI87do9Rtr9kv4qWFmoWD_atekmajfQ2EwC35tcwspWLrf2yoJPiliiIr4Axb0wKHLU6DQZUvBexw/pub?gid=0&single=true&output=csv').trim();
  if (!url) return shop.products;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) return shop.products;
    return parseProducts(await response.text());
  } catch {
    return shop.products;
  }
}
