export const AMAZON_AFFILIATE_TAG = 'bastelar-21';
export const AMAZON_ES_ORIGIN = 'https://www.amazon.es';

export type AffiliateProductImageKey =
  | 'chess_set'
  | 'chess_clock'
  | 'headphones'
  | 'ereader';

export const AFFILIATE_PRODUCT_IMAGES: Record<AffiliateProductImageKey, string> = {
  chess_set: '/src/assets/images/product_chess_set_1795875536732.jpg',
  chess_clock: '/src/assets/images/product_chess_clock_1795875536286.jpg',
  headphones: '/src/assets/images/product_noise_headphones_1795875536884.jpg',
  ereader: '/src/assets/images/product_ereader_study_1795875537406.jpg',
};

/**
 * Forces any Amazon URL onto https://www.amazon.es with tag=bastelar-21.
 */
export function enforceAmazonEsAffiliateUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl, AMAZON_ES_ORIGIN);
    const isAmazonHost =
      parsed.hostname === 'amazon.es' ||
      parsed.hostname.endsWith('.amazon.es') ||
      parsed.hostname.includes('amazon.');

    const target = isAmazonHost
      ? new URL(`${AMAZON_ES_ORIGIN}${parsed.pathname}${parsed.search}`)
      : new URL(`${AMAZON_ES_ORIGIN}/s`);

    target.protocol = 'https:';
    target.hostname = 'www.amazon.es';
    target.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return target.toString();
  } catch {
    return `${AMAZON_ES_ORIGIN}/?tag=${AMAZON_AFFILIATE_TAG}`;
  }
}

/**
 * Builds an Amazon.es search URL compatible with amazon.es and tagged with bastelar-21.
 */
export function buildAmazonEsSearchUrl(searchQuery: string): string {
  const url = new URL(`${AMAZON_ES_ORIGIN}/s`);
  url.searchParams.set('k', searchQuery.trim());
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}

export const AMAZON_ES_PRODUCT_QUERIES: Record<AffiliateProductImageKey, string> = {
  chess_set: 'tablero ajedrez madera staunton plegable',
  chess_clock: 'reloj ajedrez digital DGT',
  headphones: 'auriculares inalambricos cancelacion ruido',
  ereader: 'kindle paperwhite',
};

export const AMAZON_ES_PRODUCT_PRICES: Record<AffiliateProductImageKey, string> = {
  chess_set: '~39 €',
  chess_clock: '~59 €',
  headphones: '~79 €',
  ereader: '~169 €',
};
