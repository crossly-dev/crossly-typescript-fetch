import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionMarketHistoryResponseCandles,
  GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesFromJSON,
  GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesToJSON,
} from './GetBuyerVaultMarketPredictionMarketHistoryResponseCandles.ts';
import {
  GetBuyerVaultMarketPredictionMarketHistoryResponseNow,
  GetBuyerVaultMarketPredictionMarketHistoryResponseNowFromJSON,
  GetBuyerVaultMarketPredictionMarketHistoryResponseNowFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketHistoryResponseNowToJSON,
} from './GetBuyerVaultMarketPredictionMarketHistoryResponseNow.ts';
import {
  GetBuyerVaultMarketPredictionMarketHistoryResponsePoints,
  GetBuyerVaultMarketPredictionMarketHistoryResponsePointsFromJSON,
  GetBuyerVaultMarketPredictionMarketHistoryResponsePointsFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketHistoryResponsePointsToJSON,
} from './GetBuyerVaultMarketPredictionMarketHistoryResponsePoints.ts';

export interface GetBuyerVaultMarketPredictionMarketHistoryResponse {
  marketId: string;
  venue: GetBuyerVaultMarketPredictionMarketHistoryResponseVenueEnum;
  playMoney: boolean;
  range: GetBuyerVaultMarketPredictionMarketHistoryResponseRangeEnum;
  bucketMinutes: number;
  points: Array<GetBuyerVaultMarketPredictionMarketHistoryResponsePoints>;
  candles: Array<GetBuyerVaultMarketPredictionMarketHistoryResponseCandles>;
  now: GetBuyerVaultMarketPredictionMarketHistoryResponseNow;
  note: string;
}

export enum GetBuyerVaultMarketPredictionMarketHistoryResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}/**
*/
export enum GetBuyerVaultMarketPredictionMarketHistoryResponseRangeEnum {
  All = 'all',
  _1d = '1d',
  _1w = '1w',
  _1m = '1m'
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseFromJSON(json: any): GetBuyerVaultMarketPredictionMarketHistoryResponse {
  return GetBuyerVaultMarketPredictionMarketHistoryResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'venue': json['venue'],
    'playMoney': json['playMoney'],
    'range': json['range'],
    'bucketMinutes': json['bucketMinutes'],
    'points': ((json['points'] as Array<any>).map(GetBuyerVaultMarketPredictionMarketHistoryResponsePointsFromJSON)),
    'candles': ((json['candles'] as Array<any>).map(GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesFromJSON)),
    'now': GetBuyerVaultMarketPredictionMarketHistoryResponseNowFromJSON(json['now']),
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseToJSON(value?: GetBuyerVaultMarketPredictionMarketHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'venue': value.venue,
    'playMoney': value.playMoney,
    'range': value.range,
    'bucketMinutes': value.bucketMinutes,
    'points': ((value.points as Array<any>).map(GetBuyerVaultMarketPredictionMarketHistoryResponsePointsToJSON)),
    'candles': ((value.candles as Array<any>).map(GetBuyerVaultMarketPredictionMarketHistoryResponseCandlesToJSON)),
    'now': GetBuyerVaultMarketPredictionMarketHistoryResponseNowToJSON(value.now),
    'note': value.note,
  };
}

