import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorthVaultResponseSellNowBlocked {
  bookKey: string;
  reason: string;
}

export function GetVaultMarketWorthVaultResponseSellNowBlockedFromJSON(json: any): GetVaultMarketWorthVaultResponseSellNowBlocked {
  return GetVaultMarketWorthVaultResponseSellNowBlockedFromJSONTyped(json, false);
}

export function GetVaultMarketWorthVaultResponseSellNowBlockedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthVaultResponseSellNowBlocked {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'reason': json['reason'],
  };
}

export function GetVaultMarketWorthVaultResponseSellNowBlockedToJSON(value?: GetVaultMarketWorthVaultResponseSellNowBlocked | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'reason': value.reason,
  };
}

