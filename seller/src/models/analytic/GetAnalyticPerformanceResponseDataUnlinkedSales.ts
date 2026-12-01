import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticPerformanceResponseDataUnlinkedSales {
  count: number;
  netSalesCents: number;
}

export function GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSON(json: any): GetAnalyticPerformanceResponseDataUnlinkedSales {
  return GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSONTyped(json, false);
}

export function GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticPerformanceResponseDataUnlinkedSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'netSalesCents': json['netSalesCents'],
  };
}

export function GetAnalyticPerformanceResponseDataUnlinkedSalesToJSON(value?: GetAnalyticPerformanceResponseDataUnlinkedSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'netSalesCents': value.netSalesCents,
  };
}

