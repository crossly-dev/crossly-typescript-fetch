import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPlaceOffersItemMarket,
  ListWorldPlaceOffersItemMarketFromJSON,
  ListWorldPlaceOffersItemMarketFromJSONTyped,
  ListWorldPlaceOffersItemMarketToJSON,
} from './ListWorldPlaceOffersItemMarket.ts';

export interface ListWorldPlaceOffersItem {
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
  market?: ListWorldPlaceOffersItemMarket | null;
}

export function ListWorldPlaceOffersItemFromJSON(json: any): ListWorldPlaceOffersItem {
  return ListWorldPlaceOffersItemFromJSONTyped(json, false);
}

export function ListWorldPlaceOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceOffersItem {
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
    'market': !exists(json, 'market') ? undefined : ListWorldPlaceOffersItemMarketFromJSON(json['market']),
  };
}

export function ListWorldPlaceOffersItemToJSON(value?: ListWorldPlaceOffersItem | null): any {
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
    'market': ListWorldPlaceOffersItemMarketToJSON(value.market),
  };
}

