import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionLeaderboardResponseRows {
  rank: number;
  forecasterId: string;
  displayName: string;
  pnlCents: number;
  settled: number;
  accuracyBps?: number | null;
  forecasts: number;
  brier?: number | null;
}

export function GetVaultMarketPredictionLeaderboardResponseRowsFromJSON(json: any): GetVaultMarketPredictionLeaderboardResponseRows {
  return GetVaultMarketPredictionLeaderboardResponseRowsFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionLeaderboardResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLeaderboardResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'forecasterId': json['forecasterId'],
    'displayName': json['displayName'],
    'pnlCents': json['pnlCents'],
    'settled': json['settled'],
    'accuracyBps': !exists(json, 'accuracyBps') ? undefined : json['accuracyBps'],
    'forecasts': json['forecasts'],
    'brier': !exists(json, 'brier') ? undefined : json['brier'],
  };
}

export function GetVaultMarketPredictionLeaderboardResponseRowsToJSON(value?: GetVaultMarketPredictionLeaderboardResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rank': value.rank,
    'forecasterId': value.forecasterId,
    'displayName': value.displayName,
    'pnlCents': value.pnlCents,
    'settled': value.settled,
    'accuracyBps': value.accuracyBps,
    'forecasts': value.forecasts,
    'brier': value.brier,
  };
}

