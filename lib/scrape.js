import * as cheerio from 'cheerio';

const SHOP_BASE = 'https://www.promechi.com/tienda';

function normalizeText(t) {
  return (t || '').replace(/\s+/g, ' ').trim();
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      'user-agent': 'Mozilla/5.0 (compatible; CatalogoEditorialBot/1.0; +https://agentic-53212f37.vercel.app)'
    },
    // no-cache to keep fresh on server-side revalidate
    cache: 'no-store'
  });
  if (!res.ok) throw new Error(`Fallo al obtener ${url}: ${res.status}`);
  return await res.text();
}

function parseProductsFromShop(html, pageUrl) {
  const $ = cheerio.load(html);
  const items = [];
  $(".products .product").each((_, el) => {
    const anchor = $(el).find("a.woocommerce-LoopProduct-link, a.woocommerce-loop-product__link").first();
    const url = anchor.attr('href');
    const title = normalizeText($(el).find('.woocommerce-loop-product__title').text()) || normalizeText(anchor.text());
    const price = normalizeText($(el).find('.price').text());
    let image = $(el).find('img').attr('data-src') || $(el).find('img').attr('src');
    if (image && image.startsWith('//')) image = 'https:' + image;

    if (url && title) {
      items.push({
        url,
        title,
        price,
        image,
        source: pageUrl
      });
    }
  });
  return items;
}

export async function scrapeProducts({ maxPages = 3 } = {}) {
  const pages = Array.from({ length: maxPages }, (_, i) => i + 1);
  const urls = pages.map((p) => (p === 1 ? SHOP_BASE + '/' : `${SHOP_BASE}/page/${p}/`));

  const htmls = await Promise.allSettled(urls.map((u) => fetchHtml(u)));

  const products = [];
  htmls.forEach((res, idx) => {
    if (res.status === 'fulfilled') {
      const url = urls[idx];
      products.push(...parseProductsFromShop(res.value, url));
    }
  });

  // Deduplicate by URL
  const seen = new Set();
  const unique = [];
  for (const p of products) {
    if (!seen.has(p.url)) {
      seen.add(p.url);
      unique.push(p);
    }
  }

  return unique;
}
