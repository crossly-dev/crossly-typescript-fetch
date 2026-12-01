import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowFollowingItemPerson,
  ListVaultMarketFollowFollowingItemPersonFromJSON,
  ListVaultMarketFollowFollowingItemPersonFromJSONTyped,
  ListVaultMarketFollowFollowingItemPersonToJSON,
} from './ListVaultMarketFollowFollowingItemPerson.ts';
import {
  ListVaultMarketFollowFollowingItemShares,
  ListVaultMarketFollowFollowingItemSharesFromJSON,
  ListVaultMarketFollowFollowingItemSharesFromJSONTyped,
  ListVaultMarketFollowFollowingItemSharesToJSON,
} from './ListVaultMarketFollowFollowingItemShares.ts';

export interface ListVaultMarketFollowFollowingItem {
  person: ListVaultMarketFollowFollowingItemPerson;
  since?: string | null;
  shares: ListVaultMarketFollowFollowingItemShares;
  copyWatching: boolean;
}

export function ListVaultMarketFollowFollowingItemFromJSON(json: any): ListVaultMarketFollowFollowingItem {
  return ListVaultMarketFollowFollowingItemFromJSONTyped(json, false);
}

export function ListVaultMarketFollowFollowingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFollowingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'person': ListVaultMarketFollowFollowingItemPersonFromJSON(json['person']),
    'since': !exists(json, 'since') ? undefined : json['since'],
    'shares': ListVaultMarketFollowFollowingItemSharesFromJSON(json['shares']),
    'copyWatching': json['copyWatching'],
  };
}

export function ListVaultMarketFollowFollowingItemToJSON(value?: ListVaultMarketFollowFollowingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'person': ListVaultMarketFollowFollowingItemPersonToJSON(value.person),
    'since': value.since,
    'shares': ListVaultMarketFollowFollowingItemSharesToJSON(value.shares),
    'copyWatching': value.copyWatching,
  };
}

