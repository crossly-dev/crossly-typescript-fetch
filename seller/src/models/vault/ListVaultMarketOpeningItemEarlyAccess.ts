import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOpeningItemEarlyAccessYou,
  ListVaultMarketOpeningItemEarlyAccessYouFromJSON,
  ListVaultMarketOpeningItemEarlyAccessYouFromJSONTyped,
  ListVaultMarketOpeningItemEarlyAccessYouToJSON,
} from './ListVaultMarketOpeningItemEarlyAccessYou.ts';

/**
 * Just opened: Crossly One members trade first; when everyone (and you) can. Null outside that window.
 */
export interface ListVaultMarketOpeningItemEarlyAccess {
  openedAt: string;
  everyoneFrom?: string | null;
  you?: ListVaultMarketOpeningItemEarlyAccessYou | null;
}

export function ListVaultMarketOpeningItemEarlyAccessFromJSON(json: any): ListVaultMarketOpeningItemEarlyAccess {
  return ListVaultMarketOpeningItemEarlyAccessFromJSONTyped(json, false);
}

export function ListVaultMarketOpeningItemEarlyAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemEarlyAccess {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'openedAt': json['openedAt'],
    'everyoneFrom': !exists(json, 'everyoneFrom') ? undefined : json['everyoneFrom'],
    'you': !exists(json, 'you') ? undefined : ListVaultMarketOpeningItemEarlyAccessYouFromJSON(json['you']),
  };
}

export function ListVaultMarketOpeningItemEarlyAccessToJSON(value?: ListVaultMarketOpeningItemEarlyAccess | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'openedAt': value.openedAt,
    'everyoneFrom': value.everyoneFrom,
    'you': ListVaultMarketOpeningItemEarlyAccessYouToJSON(value.you),
  };
}

