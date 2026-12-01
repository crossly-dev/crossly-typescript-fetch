import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMarketForecastResponse {
  count: number;
  medianBps?: number | null;
  note: string;
}

export function GetVaultMarketPredictionMarketForecastResponseFromJSON(json: any): GetVaultMarketPredictionMarketForecastResponse {
  return GetVaultMarketPredictionMarketForecastResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketForecastResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketForecastResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'medianBps': !exists(json, 'medianBps') ? undefined : json['medianBps'],
    'note': json['note'],
  };
}

export function GetVaultMarketPredictionMarketForecastResponseToJSON(value?: GetVaultMarketPredictionMarketForecastResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'medianBps': value.medianBps,
    'note': value.note,
  };
}

