export const runtime = 'nodejs';

import { scrapeProducts } from '../../../lib/scrape';

export async function GET() {
  try {
    const products = await scrapeProducts({ maxPages: 4 });
    return new Response(JSON.stringify({ products }), {
      headers: { 'content-type': 'application/json' },
      status: 200,
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message || 'Error' }), {
      headers: { 'content-type': 'application/json' },
      status: 500,
    });
  }
}
