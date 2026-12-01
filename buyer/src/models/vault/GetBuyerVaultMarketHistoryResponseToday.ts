import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketHistoryResponseToday {
  since: any | null;
  previousCents: any | null;
  changeCents: any | null;
  changeBps?: any | null;
}

export function GetBuyerVaultMarketHistoryResponseTodayFromJSON(json: any): GetBuyerVaultMarketHistoryResponseToday {
  return GetBuyerVaultMarketHistoryResponseTodayFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketHistoryResponseTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketHistoryResponseToday {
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

export function GetBuyerVaultMarketHistoryResponseTodayToJSON(value?: GetBuyerVaultMarketHistoryResponseToday | null): any {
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

