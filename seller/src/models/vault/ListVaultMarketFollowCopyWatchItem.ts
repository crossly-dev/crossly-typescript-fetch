import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowCopyWatchItemPerson,
  ListVaultMarketFollowCopyWatchItemPersonFromJSON,
  ListVaultMarketFollowCopyWatchItemPersonFromJSONTyped,
  ListVaultMarketFollowCopyWatchItemPersonToJSON,
} from './ListVaultMarketFollowCopyWatchItemPerson.ts';

export interface ListVaultMarketFollowCopyWatchItem {
  person: ListVaultMarketFollowCopyWatchItemPerson;
  since: string;
  active: boolean;
}

export function ListVaultMarketFollowCopyWatchItemFromJSON(json: any): ListVaultMarketFollowCopyWatchItem {
  return ListVaultMarketFollowCopyWatchItemFromJSONTyped(json, false);
}

export function ListVaultMarketFollowCopyWatchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'person': ListVaultMarketFollowCopyWatchItemPersonFromJSON(json['person']),
    'since': json['since'],
    'active': json['active'],
  };
}

export function ListVaultMarketFollowCopyWatchItemToJSON(value?: ListVaultMarketFollowCopyWatchItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'person': ListVaultMarketFollowCopyWatchItemPersonToJSON(value.person),
    'since': value.since,
    'active': value.active,
  };
}

