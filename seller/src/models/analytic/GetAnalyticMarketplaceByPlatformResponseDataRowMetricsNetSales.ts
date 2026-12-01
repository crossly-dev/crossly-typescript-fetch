import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales {
  value?: number | null;
  n?: number | null;
  delta: { [key: string]: any; };
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales {
  return GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'n': !exists(json, 'n') ? undefined : json['n'],
    'delta': json['delta'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'n': value.n,
    'delta': value.delta,
  };
}

