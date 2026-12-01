import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceByPlatformResponseDataSeries {
  date: string;
  netSalesCents: number;
  netProfitCents: number;
  unitsSold: number;
  feesCents: number;
}

export function GetAnalyticMarketplaceByPlatformResponseDataSeriesFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataSeries {
  return GetAnalyticMarketplaceByPlatformResponseDataSeriesFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': json['netProfitCents'],
    'unitsSold': json['unitsSold'],
    'feesCents': json['feesCents'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataSeriesToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'netSalesCents': value.netSalesCents,
    'netProfitCents': value.netProfitCents,
    'unitsSold': value.unitsSold,
    'feesCents': value.feesCents,
  };
}

