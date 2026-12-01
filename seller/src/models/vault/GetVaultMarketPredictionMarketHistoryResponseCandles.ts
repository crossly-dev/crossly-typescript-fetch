import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMarketHistoryResponseCandles {
  t: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export function GetVaultMarketPredictionMarketHistoryResponseCandlesFromJSON(json: any): GetVaultMarketPredictionMarketHistoryResponseCandles {
  return GetVaultMarketPredictionMarketHistoryResponseCandlesFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketHistoryResponseCandlesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketHistoryResponseCandles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    't': json['t'],
    'open': json['open'],
    'high': json['high'],
    'low': json['low'],
    'close': json['close'],
    'volume': json['volume'],
  };
}

export function GetVaultMarketPredictionMarketHistoryResponseCandlesToJSON(value?: GetVaultMarketPredictionMarketHistoryResponseCandles | null): any {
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
    'volume': value.volume,
  };
}

