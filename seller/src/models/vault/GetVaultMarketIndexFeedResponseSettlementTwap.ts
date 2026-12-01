import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexFeedResponseSettlementTwap {
  day: string;
  value?: number | null;
  n: number;
  complete: boolean;
  windowDays: number;
  frozen: boolean;
}

export function GetVaultMarketIndexFeedResponseSettlementTwapFromJSON(json: any): GetVaultMarketIndexFeedResponseSettlementTwap {
  return GetVaultMarketIndexFeedResponseSettlementTwapFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedResponseSettlementTwapFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedResponseSettlementTwap {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'n': json['n'],
    'complete': json['complete'],
    'windowDays': json['windowDays'],
    'frozen': json['frozen'],
  };
}

export function GetVaultMarketIndexFeedResponseSettlementTwapToJSON(value?: GetVaultMarketIndexFeedResponseSettlementTwap | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'value': value.value,
    'n': value.n,
    'complete': value.complete,
    'windowDays': value.windowDays,
    'frozen': value.frozen,
  };
}

