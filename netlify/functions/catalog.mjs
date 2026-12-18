import shop from '../../public/shop.js';
import { currencySymbol, loadProducts } from '../lib/storefront.mjs';

export default async function catalog(request) {
  if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  const products = await loadProducts();
  const categories = products === shop.products ? shop.categories : [
    shop.categories[0],
    ...Array.from(new Set(products.map(product => product.category)), id =>
      shop.categories.find(category => category.id === id) || { id, label: id }),
  ];
  return Response.json({ products, categories, currencySymbol: currencySymbol() }, {
    headers: { 'Cache-Control': 'no-cache', 'Netlify-CDN-Cache-Control': 'public, s-maxage=60' },
  });
}

export const config = { path: '/api/catalog' };
