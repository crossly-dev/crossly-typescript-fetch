import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleDropResponseDataListings {
  platformListingId: string;
  listingId: string;
  title?: string | null;
  imageUrl?: string | null;
  priceCents?: number | null;
  status: string;
  /**
   * The Crossly listing's slug (platform_listings.platform_listing_id): what the cart adds by.
   */
  slug?: string | null;
  /**
   * Units the listing offers (null = untracked): a pre-book's reservable quantity.
   */
  quantity?: number | null;
}

export function GetBuyerWholesaleDropResponseDataListingsFromJSON(json: any): GetBuyerWholesaleDropResponseDataListings {
  return GetBuyerWholesaleDropResponseDataListingsFromJSONTyped(json, false);
}

export function GetBuyerWholesaleDropResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleDropResponseDataListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'status': json['status'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
  };
}

export function GetBuyerWholesaleDropResponseDataListingsToJSON(value?: GetBuyerWholesaleDropResponseDataListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'listingId': value.listingId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'status': value.status,
    'slug': value.slug,
    'quantity': value.quantity,
  };
}

