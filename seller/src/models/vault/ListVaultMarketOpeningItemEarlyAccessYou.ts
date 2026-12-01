import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOpeningItemEarlyAccessYou {
  allowed: boolean;
  at?: string | null;
}

export function ListVaultMarketOpeningItemEarlyAccessYouFromJSON(json: any): ListVaultMarketOpeningItemEarlyAccessYou {
  return ListVaultMarketOpeningItemEarlyAccessYouFromJSONTyped(json, false);
}

export function ListVaultMarketOpeningItemEarlyAccessYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemEarlyAccessYou {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowed': json['allowed'],
    'at': !exists(json, 'at') ? undefined : json['at'],
  };
}

export function ListVaultMarketOpeningItemEarlyAccessYouToJSON(value?: ListVaultMarketOpeningItemEarlyAccessYou | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowed': value.allowed,
    'at': value.at,
  };
}

