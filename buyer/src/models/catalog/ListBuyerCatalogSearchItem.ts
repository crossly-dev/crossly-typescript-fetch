import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCatalogSearchItem {
  slug: string;
  title: string;
  priceCents: number;
  /**
   * MSRP above the ask, or null. Never fabricated from a stale value.
   */
  compareAtCents?: number | null;
  currency: string;
  condition?: string | null;
  brand?: string | null;
  categoryMain?: string | null;
  categorySub?: string | null;
  thumbnail?: string | null;
  images: Array<string>;
  sellerUsername?: string | null;
  sellerDisplayName?: string | null;
  /**
   * Units a buyer can actually take right now. Reserved units are excluded.
   */
  quantityAvailable: number;
  listedAt?: string | null;
  /**
   * Canonical buyer-facing URL, so a client never has to build one.
   */
  url: string;
  /**
   * The listing's media include AI-generated images/video (or the seller declared it).
   */
  aiMedia: boolean;
  /**
   * The AI tag is there only because Crossly's detector flagged an image (0507).
   */
  aiMediaDetected: boolean;
}

export function ListBuyerCatalogSearchItemFromJSON(json: any): ListBuyerCatalogSearchItem {
  return ListBuyerCatalogSearchItemFromJSONTyped(json, false);
}

export function ListBuyerCatalogSearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogSearchItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'compareAtCents': !exists(json, 'compareAtCents') ? undefined : json['compareAtCents'],
    'currency': json['currency'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'categoryMain': !exists(json, 'categoryMain') ? undefined : json['categoryMain'],
    'categorySub': !exists(json, 'categorySub') ? undefined : json['categorySub'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'images': json['images'],
    'sellerUsername': !exists(json, 'sellerUsername') ? undefined : json['sellerUsername'],
    'sellerDisplayName': !exists(json, 'sellerDisplayName') ? undefined : json['sellerDisplayName'],
    'quantityAvailable': json['quantityAvailable'],
    'listedAt': !exists(json, 'listedAt') ? undefined : json['listedAt'],
    'url': json['url'],
    'aiMedia': json['aiMedia'],
    'aiMediaDetected': json['aiMediaDetected'],
  };
}

export function ListBuyerCatalogSearchItemToJSON(value?: ListBuyerCatalogSearchItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'compareAtCents': value.compareAtCents,
    'currency': value.currency,
    'condition': value.condition,
    'brand': value.brand,
    'categoryMain': value.categoryMain,
    'categorySub': value.categorySub,
    'thumbnail': value.thumbnail,
    'images': value.images,
    'sellerUsername': value.sellerUsername,
    'sellerDisplayName': value.sellerDisplayName,
    'quantityAvailable': value.quantityAvailable,
    'listedAt': value.listedAt,
    'url': value.url,
    'aiMedia': value.aiMedia,
    'aiMediaDetected': value.aiMediaDetected,
  };
}

