import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries {
  day: string;
  value: number;
}

export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries {
  return GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': json['value'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries | null): any {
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

