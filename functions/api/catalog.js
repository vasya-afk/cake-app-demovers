import catalog from '../../netlify/functions/catalog.mjs';

export async function onRequestGet(context) {
  return catalog(context.request);
}
