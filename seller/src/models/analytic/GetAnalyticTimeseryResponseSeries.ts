import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticTimeseryResponseSeries {
  day: string;
  sales: number;
  revenue: number;
  netSalesCents: number;
  netProfitCents: number;
}

export function GetAnalyticTimeseryResponseSeriesFromJSON(json: any): GetAnalyticTimeseryResponseSeries {
  return GetAnalyticTimeseryResponseSeriesFromJSONTyped(json, false);
}

export function GetAnalyticTimeseryResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticTimeseryResponseSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'sales': json['sales'],
    'revenue': json['revenue'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': json['netProfitCents'],
  };
}

export function GetAnalyticTimeseryResponseSeriesToJSON(value?: GetAnalyticTimeseryResponseSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'sales': value.sales,
    'revenue': value.revenue,
    'netSalesCents': value.netSalesCents,
    'netProfitCents': value.netProfitCents,
  };
}

