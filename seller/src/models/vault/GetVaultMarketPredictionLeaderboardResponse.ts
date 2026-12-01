import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionLeaderboardResponseRows,
  GetVaultMarketPredictionLeaderboardResponseRowsFromJSON,
  GetVaultMarketPredictionLeaderboardResponseRowsFromJSONTyped,
  GetVaultMarketPredictionLeaderboardResponseRowsToJSON,
} from './GetVaultMarketPredictionLeaderboardResponseRows.ts';

export interface GetVaultMarketPredictionLeaderboardResponse {
  period: GetVaultMarketPredictionLeaderboardResponsePeriodEnum;
  metric: GetVaultMarketPredictionLeaderboardResponseMetricEnum;
  venue: GetVaultMarketPredictionLeaderboardResponseVenueEnum;
  playMoney: boolean;
  rows: Array<GetVaultMarketPredictionLeaderboardResponseRows>;
  note: string;
}

export enum GetVaultMarketPredictionLeaderboardResponsePeriodEnum {
  All = 'all',
  Week = 'week',
  Month = 'month'
}/**
*/
export enum GetVaultMarketPredictionLeaderboardResponseMetricEnum {
  Pnl = 'pnl',
  Accuracy = 'accuracy',
  Brier = 'brier'
}/**
*/
export enum GetVaultMarketPredictionLeaderboardResponseVenueEnum {
  Live = 'live',
  Paper = 'paper'
}

export function GetVaultMarketPredictionLeaderboardResponseFromJSON(json: any): GetVaultMarketPredictionLeaderboardResponse {
  return GetVaultMarketPredictionLeaderboardResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': json['period'],
    'metric': json['metric'],
    'venue': json['venue'],
    'playMoney': json['playMoney'],
    'rows': ((json['rows'] as Array<any>).map(GetVaultMarketPredictionLeaderboardResponseRowsFromJSON)),
    'note': json['note'],
  };
}

export function GetVaultMarketPredictionLeaderboardResponseToJSON(value?: GetVaultMarketPredictionLeaderboardResponse | null): any {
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
    'rows': ((value.rows as Array<any>).map(GetVaultMarketPredictionLeaderboardResponseRowsToJSON)),
    'note': value.note,
  };
}

