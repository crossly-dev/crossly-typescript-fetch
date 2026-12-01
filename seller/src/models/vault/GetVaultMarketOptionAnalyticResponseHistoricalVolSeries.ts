import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseHistoricalVolSeries {
  day: string;
  value: number;
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON(json: any): GetVaultMarketOptionAnalyticResponseHistoricalVolSeries {
  return GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseHistoricalVolSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': json['value'],
  };
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON(value?: GetVaultMarketOptionAnalyticResponseHistoricalVolSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'value': value.value,
  };
}

