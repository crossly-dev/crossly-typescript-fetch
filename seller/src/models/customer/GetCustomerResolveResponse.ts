import { exists, mapValues } from '../../runtime.ts';
import {
  GetCustomerResolveResponseBestRating,
  GetCustomerResolveResponseBestRatingFromJSON,
  GetCustomerResolveResponseBestRatingFromJSONTyped,
  GetCustomerResolveResponseBestRatingToJSON,
} from './GetCustomerResolveResponseBestRating.ts';
import {
  GetCustomerResolveResponseFlags,
  GetCustomerResolveResponseFlagsFromJSON,
  GetCustomerResolveResponseFlagsFromJSONTyped,
  GetCustomerResolveResponseFlagsToJSON,
} from './GetCustomerResolveResponseFlags.ts';
import {
  GetCustomerResolveResponseLastOrder,
  GetCustomerResolveResponseLastOrderFromJSON,
  GetCustomerResolveResponseLastOrderFromJSONTyped,
  GetCustomerResolveResponseLastOrderToJSON,
} from './GetCustomerResolveResponseLastOrder.ts';
import {
  GetCustomerResolveResponseLoyalty,
  GetCustomerResolveResponseLoyaltyFromJSON,
  GetCustomerResolveResponseLoyaltyFromJSONTyped,
  GetCustomerResolveResponseLoyaltyToJSON,
} from './GetCustomerResolveResponseLoyalty.ts';
import {
  GetCustomerResolveResponseOpenOffers,
  GetCustomerResolveResponseOpenOffersFromJSON,
  GetCustomerResolveResponseOpenOffersFromJSONTyped,
  GetCustomerResolveResponseOpenOffersToJSON,
} from './GetCustomerResolveResponseOpenOffers.ts';

export interface GetCustomerResolveResponse {
  normalizedHandle: string;
  /**
   * The platform the panel was opened from (the thread's / order's), when given.
   */
  platform?: string | null;
  /**
   * The seller has at least one live order from this buyer.
   */
  known: boolean;
  platforms: Array<string>;
  totalOrders: number;
  totalSpent: number;
  firstOrderAt?: string | null;
  lastOrderAt?: string | null;
  returnsCount: number;
  disputesCount: number;
  lastOrder?: GetCustomerResolveResponseLastOrder | null;
  avatarUrl?: string | null;
  displayName?: string | null;
  bestRating?: GetCustomerResolveResponseBestRating | null;
  /**
   * The buyer's Crossly account, when they bought on the seller's Crossly shop.
   */
  buyerUserId?: string | null;
  loyalty?: GetCustomerResolveResponseLoyalty | null;
  openOffers: Array<GetCustomerResolveResponseOpenOffers>;
  notes: string;
  flags: GetCustomerResolveResponseFlags;
}

export function GetCustomerResolveResponseFromJSON(json: any): GetCustomerResolveResponse {
  return GetCustomerResolveResponseFromJSONTyped(json, false);
}

export function GetCustomerResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'normalizedHandle': json['normalizedHandle'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'known': json['known'],
    'platforms': json['platforms'],
    'totalOrders': json['totalOrders'],
    'totalSpent': json['totalSpent'],
    'firstOrderAt': !exists(json, 'firstOrderAt') ? undefined : json['firstOrderAt'],
    'lastOrderAt': !exists(json, 'lastOrderAt') ? undefined : json['lastOrderAt'],
    'returnsCount': json['returnsCount'],
    'disputesCount': json['disputesCount'],
    'lastOrder': !exists(json, 'lastOrder') ? undefined : GetCustomerResolveResponseLastOrderFromJSON(json['lastOrder']),
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'bestRating': !exists(json, 'bestRating') ? undefined : GetCustomerResolveResponseBestRatingFromJSON(json['bestRating']),
    'buyerUserId': !exists(json, 'buyerUserId') ? undefined : json['buyerUserId'],
    'loyalty': !exists(json, 'loyalty') ? undefined : GetCustomerResolveResponseLoyaltyFromJSON(json['loyalty']),
    'openOffers': ((json['openOffers'] as Array<any>).map(GetCustomerResolveResponseOpenOffersFromJSON)),
    'notes': json['notes'],
    'flags': GetCustomerResolveResponseFlagsFromJSON(json['flags']),
  };
}

export function GetCustomerResolveResponseToJSON(value?: GetCustomerResolveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'normalizedHandle': value.normalizedHandle,
    'platform': value.platform,
    'known': value.known,
    'platforms': value.platforms,
    'totalOrders': value.totalOrders,
    'totalSpent': value.totalSpent,
    'firstOrderAt': value.firstOrderAt,
    'lastOrderAt': value.lastOrderAt,
    'returnsCount': value.returnsCount,
    'disputesCount': value.disputesCount,
    'lastOrder': GetCustomerResolveResponseLastOrderToJSON(value.lastOrder),
    'avatarUrl': value.avatarUrl,
    'displayName': value.displayName,
    'bestRating': GetCustomerResolveResponseBestRatingToJSON(value.bestRating),
    'buyerUserId': value.buyerUserId,
    'loyalty': GetCustomerResolveResponseLoyaltyToJSON(value.loyalty),
    'openOffers': ((value.openOffers as Array<any>).map(GetCustomerResolveResponseOpenOffersToJSON)),
    'notes': value.notes,
    'flags': GetCustomerResolveResponseFlagsToJSON(value.flags),
  };
}

