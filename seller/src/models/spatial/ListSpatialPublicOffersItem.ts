import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialPublicOffersItem {
  itemId: string;
  /**
   * platform_listings.platform_listing_id — what POST /cart/items takes.
   */
  listingSlug: string;
  priceCents: number;
  currency: string;
  /**
   * Remaining stock, when the listing declares one. Null = unknown.
   */
  available?: number | null;
  /**
   * What a buyer is entitled to know before they add it.
   */
  condition?: string | null;
  /**
   * Canonical grade key when the item is slabbed, e.g. `psa-10`.
   */
  gradeKey?: string | null;
}

export function ListSpatialPublicOffersItemFromJSON(json: any): ListSpatialPublicOffersItem {
  return ListSpatialPublicOffersItemFromJSONTyped(json, false);
}

export function ListSpatialPublicOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialPublicOffersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'listingSlug': json['listingSlug'],
    'priceCents': json['priceCents'],
    'currency': json['currency'],
    'available': !exists(json, 'available') ? undefined : json['available'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
  };
}

export function ListSpatialPublicOffersItemToJSON(value?: ListSpatialPublicOffersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'listingSlug': value.listingSlug,
    'priceCents': value.priceCents,
    'currency': value.currency,
    'available': value.available,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
  };
}

