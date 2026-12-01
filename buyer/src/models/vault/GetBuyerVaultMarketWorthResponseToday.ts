import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketWorthResponseToday {
  since: any | null;
  previousCents: any | null;
  changeCents: any | null;
  changeBps?: any | null;
}

export function GetBuyerVaultMarketWorthResponseTodayFromJSON(json: any): GetBuyerVaultMarketWorthResponseToday {
  return GetBuyerVaultMarketWorthResponseTodayFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketWorthResponseTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketWorthResponseToday {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'since': json['since'],
    'previousCents': json['previousCents'],
    'changeCents': json['changeCents'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
  };
}

export function GetBuyerVaultMarketWorthResponseTodayToJSON(value?: GetBuyerVaultMarketWorthResponseToday | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'since': value.since,
    'previousCents': value.previousCents,
    'changeCents': value.changeCents,
    'changeBps': value.changeBps,
  };
}

