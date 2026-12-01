import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketPredictionMarketHistoryResponseCandles {
  t: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesFromJSON(json: any): GetBuyerVaultMarketPredictionMarketHistoryResponseCandles {
  return GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketHistoryResponseCandles {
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

export function GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesToJSON(value?: GetBuyerVaultMarketPredictionMarketHistoryResponseCandles | null): any {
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

