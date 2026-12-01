import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryHistoryResponseCandles {
  t: string;
  open: number;
  high: number;
  low: number;
  close: number;
  shares: number;
  trades: number;
  notionalCents: number;
}

export function GetBuyerVaultMarketShareSeryHistoryResponseCandlesFromJSON(json: any): GetBuyerVaultMarketShareSeryHistoryResponseCandles {
  return GetBuyerVaultMarketShareSeryHistoryResponseCandlesFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryHistoryResponseCandlesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryHistoryResponseCandles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    't': json['t'],
    'open': json['open'],
    'high': json['high'],
    'low': json['low'],
    'close': json['close'],
    'shares': json['shares'],
    'trades': json['trades'],
    'notionalCents': json['notionalCents'],
  };
}

export function GetBuyerVaultMarketShareSeryHistoryResponseCandlesToJSON(value?: GetBuyerVaultMarketShareSeryHistoryResponseCandles | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    't': value.t,
    'open': value.open,
    'high': value.high,
    'low': value.low,
    'close': value.close,
    'shares': value.shares,
    'trades': value.trades,
    'notionalCents': value.notionalCents,
  };
}

