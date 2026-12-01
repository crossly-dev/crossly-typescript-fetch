import { exists, mapValues } from '../../runtime.ts';
/**
 * Top eBay match (or null when eBay returned zero). Drives the
 * synthesize step's title/brand/price seed.
 */
export interface CreateMagicScanResponseEbayMatch {
  itemId: string;
  legacyItemId?: string | null;
  title: string;
  brand?: string | null;
  /**
   * Integer cents.
   */
  priceCents?: number | null;
  currency?: string | null;
  condition?: string | null;
  /**
   * The category the marketplace filed the match under (id + path), when the provider returns it.
   */
  categoryId?: string | null;
  categoryPath?: string | null;
  itemUrl: string;
  thumbnailUrl?: string | null;
  /**
   * Item specifics, when the provider returns them. Always read defensively.
   */
  aspects?: { [key: string]: any; } | null;
}

export function CreateMagicScanResponseEbayMatchFromJSON(json: any): CreateMagicScanResponseEbayMatch {
  return CreateMagicScanResponseEbayMatchFromJSONTyped(json, false);
}

export function CreateMagicScanResponseEbayMatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseEbayMatch {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'legacyItemId': !exists(json, 'legacyItemId') ? undefined : json['legacyItemId'],
    'title': json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'categoryId': !exists(json, 'categoryId') ? undefined : json['categoryId'],
    'categoryPath': !exists(json, 'categoryPath') ? undefined : json['categoryPath'],
    'itemUrl': json['itemUrl'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'aspects': !exists(json, 'aspects') ? undefined : json['aspects'],
  };
}

export function CreateMagicScanResponseEbayMatchToJSON(value?: CreateMagicScanResponseEbayMatch | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'legacyItemId': value.legacyItemId,
    'title': value.title,
    'brand': value.brand,
    'priceCents': value.priceCents,
    'currency': value.currency,
    'condition': value.condition,
    'categoryId': value.categoryId,
    'categoryPath': value.categoryPath,
    'itemUrl': value.itemUrl,
    'thumbnailUrl': value.thumbnailUrl,
    'aspects': value.aspects,
  };
}

