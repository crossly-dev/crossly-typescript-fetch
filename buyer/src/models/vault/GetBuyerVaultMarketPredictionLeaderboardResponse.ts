import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionLeaderboardResponseRows,
  GetBuyerVaultMarketPredictionLeaderboardResponseRowsFromJSON,
  GetBuyerVaultMarketPredictionLeaderboardResponseRowsFromJSONTyped,
  GetBuyerVaultMarketPredictionLeaderboardResponseRowsToJSON,
} from './GetBuyerVaultMarketPredictionLeaderboardResponseRows.ts';

export interface GetBuyerVaultMarketPredictionLeaderboardResponse {
  period: GetBuyerVaultMarketPredictionLeaderboardResponsePeriodEnum;
  metric: GetBuyerVaultMarketPredictionLeaderboardResponseMetricEnum;
  venue: GetBuyerVaultMarketPredictionLeaderboardResponseVenueEnum;
  playMoney: boolean;
  rows: Array<GetBuyerVaultMarketPredictionLeaderboardResponseRows>;
  note: string;
}

export enum GetBuyerVaultMarketPredictionLeaderboardResponsePeriodEnum {
  All = 'all',
  Week = 'week',
  Month = 'month'
}/**
*/
export enum GetBuyerVaultMarketPredictionLeaderboardResponseMetricEnum {
  Pnl = 'pnl',
  Accuracy = 'accuracy',
  Brier = 'brier'
}/**
*/
export enum GetBuyerVaultMarketPredictionLeaderboardResponseVenueEnum {
  Live = 'live',
  Paper = 'paper'
}

export function GetBuyerVaultMarketPredictionLeaderboardResponseFromJSON(json: any): GetBuyerVaultMarketPredictionLeaderboardResponse {
  return GetBuyerVaultMarketPredictionLeaderboardResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': json['period'],
    'metric': json['metric'],
    'venue': json['venue'],
    'playMoney': json['playMoney'],
    'rows': ((json['rows'] as Array<any>).map(GetBuyerVaultMarketPredictionLeaderboardResponseRowsFromJSON)),
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketPredictionLeaderboardResponseToJSON(value?: GetBuyerVaultMarketPredictionLeaderboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'period': value.period,
    'metric': value.metric,
    'venue': value.venue,
    'playMoney': value.playMoney,
    'rows': ((value.rows as Array<any>).map(GetBuyerVaultMarketPredictionLeaderboardResponseRowsToJSON)),
    'note': value.note,
  };
}

