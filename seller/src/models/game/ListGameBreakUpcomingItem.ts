import { exists, mapValues } from '../../runtime.ts';
import {
  ListGameBreakUpcomingItemHits,
  ListGameBreakUpcomingItemHitsFromJSON,
  ListGameBreakUpcomingItemHitsFromJSONTyped,
  ListGameBreakUpcomingItemHitsToJSON,
} from './ListGameBreakUpcomingItemHits.ts';
import {
  ListGameBreakUpcomingItemSpots,
  ListGameBreakUpcomingItemSpotsFromJSON,
  ListGameBreakUpcomingItemSpotsFromJSONTyped,
  ListGameBreakUpcomingItemSpotsToJSON,
} from './ListGameBreakUpcomingItemSpots.ts';
import {
  NameSlug,
  NameSlugFromJSON,
  NameSlugFromJSONTyped,
  NameSlugToJSON,
} from '../common/NameSlug.ts';

export interface ListGameBreakUpcomingItem {
  breakId: string;
  title: string;
  product?: string | null;
  status: string;
  /**
   * Scheduled start (ISO), and whether the seller is breaking right now.
   */
  startsAt?: string | null;
  /**
   * When the viewer gets in (ISO): the start, or earlier for a loyalty member with the seller's `live_early_entry`
   * perk. Null with no start. Optional: a board read without a viewer leaves it at the start.
   */
  doorsOpenAt?: string | null;
  live: boolean;
  shop: NameSlug;
  /**
   * The listing the spots are bought through, on crossly.net. Never a world checkout.
   */
  buyUrl?: string | null;
  spotsLeft: number;
  spots: Array<ListGameBreakUpcomingItemSpots>;
  hits: Array<ListGameBreakUpcomingItemHits>;
}

export function ListGameBreakUpcomingItemFromJSON(json: any): ListGameBreakUpcomingItem {
  return ListGameBreakUpcomingItemFromJSONTyped(json, false);
}

export function ListGameBreakUpcomingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameBreakUpcomingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'breakId': json['breakId'],
    'title': json['title'],
    'product': !exists(json, 'product') ? undefined : json['product'],
    'status': json['status'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'doorsOpenAt': !exists(json, 'doorsOpenAt') ? undefined : json['doorsOpenAt'],
    'live': json['live'],
    'shop': NameSlugFromJSON(json['shop']),
    'buyUrl': !exists(json, 'buyUrl') ? undefined : json['buyUrl'],
    'spotsLeft': json['spotsLeft'],
    'spots': ((json['spots'] as Array<any>).map(ListGameBreakUpcomingItemSpotsFromJSON)),
    'hits': ((json['hits'] as Array<any>).map(ListGameBreakUpcomingItemHitsFromJSON)),
  };
}

export function ListGameBreakUpcomingItemToJSON(value?: ListGameBreakUpcomingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'breakId': value.breakId,
    'title': value.title,
    'product': value.product,
    'status': value.status,
    'startsAt': value.startsAt,
    'doorsOpenAt': value.doorsOpenAt,
    'live': value.live,
    'shop': NameSlugToJSON(value.shop),
    'buyUrl': value.buyUrl,
    'spotsLeft': value.spotsLeft,
    'spots': ((value.spots as Array<any>).map(ListGameBreakUpcomingItemSpotsToJSON)),
    'hits': ((value.hits as Array<any>).map(ListGameBreakUpcomingItemHitsToJSON)),
  };
}

