import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseHistoricalVolWindows {
  days: number;
  vol?: number | null;
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON(json: any): GetVaultMarketOptionAnalyticResponseHistoricalVolWindows {
  return GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseHistoricalVolWindows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'vol': !exists(json, 'vol') ? undefined : json['vol'],
  };
}

export function GetVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON(value?: GetVaultMarketOptionAnalyticResponseHistoricalVolWindows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'vol': value.vol,
  };
}

