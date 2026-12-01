import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows {
  days: number;
  vol?: number | null;
}

export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows {
  return GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'vol': !exists(json, 'vol') ? undefined : json['vol'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindowsToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows | null): any {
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

