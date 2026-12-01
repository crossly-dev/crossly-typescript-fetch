import { exists, mapValues } from '../../runtime.ts';
import {
  GetCustomerResolveResponseBestRating,
  GetCustomerResolveResponseBestRatingFromJSON,
  GetCustomerResolveResponseBestRatingFromJSONTyped,
  GetCustomerResolveResponseBestRatingToJSON,
} from './GetCustomerResolveResponseBestRating.ts';

export interface ListCustomersItem {
  normalizedHandle: string;
  platforms: Array<string>;
  totalOrders: number;
  totalSpent: number;
  avatarUrl?: string | null;
  displayName?: string | null;
  bestRating?: GetCustomerResolveResponseBestRating | null;
}

export function ListCustomersItemFromJSON(json: any): ListCustomersItem {
  return ListCustomersItemFromJSONTyped(json, false);
}

export function ListCustomersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCustomersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'normalizedHandle': json['normalizedHandle'],
    'platforms': json['platforms'],
    'totalOrders': json['totalOrders'],
    'totalSpent': json['totalSpent'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'bestRating': !exists(json, 'bestRating') ? undefined : GetCustomerResolveResponseBestRatingFromJSON(json['bestRating']),
  };
}

export function ListCustomersItemToJSON(value?: ListCustomersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'normalizedHandle': value.normalizedHandle,
    'platforms': value.platforms,
    'totalOrders': value.totalOrders,
    'totalSpent': value.totalSpent,
    'avatarUrl': value.avatarUrl,
    'displayName': value.displayName,
    'bestRating': GetCustomerResolveResponseBestRatingToJSON(value.bestRating),
  };
}

