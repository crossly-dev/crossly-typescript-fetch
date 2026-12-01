import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMarketHistoryResponsePoints {
  t: string;
  probabilityBps?: number | null;
  yesBidCents?: number | null;
  yesAskCents?: number | null;
  volumeContracts: number;
  openInterest: number;
}

export function GetVaultMarketPredictionMarketHistoryResponsePointsFromJSON(json: any): GetVaultMarketPredictionMarketHistoryResponsePoints {
  return GetVaultMarketPredictionMarketHistoryResponsePointsFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketHistoryResponsePointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketHistoryResponsePoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    't': json['t'],
    'probabilityBps': !exists(json, 'probabilityBps') ? undefined : json['probabilityBps'],
    'yesBidCents': !exists(json, 'yesBidCents') ? undefined : json['yesBidCents'],
    'yesAskCents': !exists(json, 'yesAskCents') ? undefined : json['yesAskCents'],
    'volumeContracts': json['volumeContracts'],
    'openInterest': json['openInterest'],
  };
}

export function GetVaultMarketPredictionMarketHistoryResponsePointsToJSON(value?: GetVaultMarketPredictionMarketHistoryResponsePoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    't': value.t,
    'probabilityBps': value.probabilityBps,
    'yesBidCents': value.yesBidCents,
    'yesAskCents': value.yesAskCents,
    'volumeContracts': value.volumeContracts,
    'openInterest': value.openInterest,
  };
}

