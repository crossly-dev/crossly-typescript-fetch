import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionForecasterByIdResponseRecent {
  marketId: string;
  title: string;
  side?: string | null;
  outcome: string;
  settledAt: string;
}

export function GetVaultMarketPredictionForecasterByIdResponseRecentFromJSON(json: any): GetVaultMarketPredictionForecasterByIdResponseRecent {
  return GetVaultMarketPredictionForecasterByIdResponseRecentFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionForecasterByIdResponseRecentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionForecasterByIdResponseRecent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'title': json['title'],
    'side': !exists(json, 'side') ? undefined : json['side'],
    'outcome': json['outcome'],
    'settledAt': json['settledAt'],
  };
}

export function GetVaultMarketPredictionForecasterByIdResponseRecentToJSON(value?: GetVaultMarketPredictionForecasterByIdResponseRecent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'title': value.title,
    'side': value.side,
    'outcome': value.outcome,
    'settledAt': value.settledAt,
  };
}

