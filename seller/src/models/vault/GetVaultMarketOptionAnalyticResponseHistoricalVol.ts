import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeries,
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON,
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSONTyped,
  GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON,
} from './GetVaultMarketOptionAnalyticResponseHistoricalVolSeries.ts';
import {
  GetVaultMarketOptionAnalyticResponseHistoricalVolWindows,
  GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON,
  GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped,
  GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON,
} from './GetVaultMarketOptionAnalyticResponseHistoricalVolWindows.ts';

export interface GetVaultMarketOptionAnalyticResponseHistoricalVol {
  source: string;
  windows: Array<GetVaultMarketOptionAnalyticResponseHistoricalVolWindows>;
  series: Array<GetVaultMarketOptionAnalyticResponseHistoricalVolSeries>;
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolFromJSON(json: any): GetVaultMarketOptionAnalyticResponseHistoricalVol {
  return GetVaultMarketOptionAnalyticResponseHistoricalVolFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseHistoricalVol {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'windows': ((json['windows'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON)),
    'series': ((json['series'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesFromJSON)),
  };
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolToJSON(value?: GetVaultMarketOptionAnalyticResponseHistoricalVol | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'windows': ((value.windows as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON)),
    'series': ((value.series as Array<any>).map(GetVaultMarketOptionAnalyticResponseHistoricalVolSeriesToJSON)),
  };
}

