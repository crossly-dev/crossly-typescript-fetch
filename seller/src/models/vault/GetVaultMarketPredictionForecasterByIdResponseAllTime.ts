import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionForecasterByIdResponseAllTime {
  pnlCents: number;
  settled: number;
  accuracyBps?: number | null;
  forecasts: number;
  brier?: number | null;
}

export function GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSON(json: any): GetVaultMarketPredictionForecasterByIdResponseAllTime {
  return GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionForecasterByIdResponseAllTime {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pnlCents': json['pnlCents'],
    'settled': json['settled'],
    'accuracyBps': !exists(json, 'accuracyBps') ? undefined : json['accuracyBps'],
    'forecasts': json['forecasts'],
    'brier': !exists(json, 'brier') ? undefined : json['brier'],
  };
}

export function GetVaultMarketPredictionForecasterByIdResponseAllTimeToJSON(value?: GetVaultMarketPredictionForecasterByIdResponseAllTime | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pnlCents': value.pnlCents,
    'settled': value.settled,
    'accuracyBps': value.accuracyBps,
    'forecasts': value.forecasts,
    'brier': value.brier,
  };
}

