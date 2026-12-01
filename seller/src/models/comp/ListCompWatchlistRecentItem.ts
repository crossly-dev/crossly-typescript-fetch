import { exists, mapValues } from '../../runtime.ts';
export interface ListCompWatchlistRecentItem {
  id: string;
  platform: string;
  title: string;
  brand?: string | null;
  soldPrice: string;
  imageUrl?: string | null;
  listingUrl?: string | null;
  scrapedAt: string;
  soldAtApprox?: string | null;
}

export function ListCompWatchlistRecentItemFromJSON(json: any): ListCompWatchlistRecentItem {
  return ListCompWatchlistRecentItemFromJSONTyped(json, false);
}

export function ListCompWatchlistRecentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCompWatchlistRecentItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'title': json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'soldPrice': json['sold_price'],
    'imageUrl': !exists(json, 'image_url') ? undefined : json['image_url'],
    'listingUrl': !exists(json, 'listing_url') ? undefined : json['listing_url'],
    'scrapedAt': json['scraped_at'],
    'soldAtApprox': !exists(json, 'sold_at_approx') ? undefined : json['sold_at_approx'],
  };
}

export function ListCompWatchlistRecentItemToJSON(value?: ListCompWatchlistRecentItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'title': value.title,
    'brand': value.brand,
    'sold_price': value.soldPrice,
    'image_url': value.imageUrl,
    'listing_url': value.listingUrl,
    'scraped_at': value.scrapedAt,
    'sold_at_approx': value.soldAtApprox,
  };
}

