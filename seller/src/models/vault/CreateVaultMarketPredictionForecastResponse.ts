import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionForecastResponse {
  marketId: string;
  probabilityBps: number;
  note?: string | null;
}

export function CreateVaultMarketPredictionForecastResponseFromJSON(json: any): CreateVaultMarketPredictionForecastResponse {
  return CreateVaultMarketPredictionForecastResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionForecastResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionForecastResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'probabilityBps': json['probabilityBps'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateVaultMarketPredictionForecastResponseToJSON(value?: CreateVaultMarketPredictionForecastResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'probabilityBps': value.probabilityBps,
    'note': value.note,
  };
}

