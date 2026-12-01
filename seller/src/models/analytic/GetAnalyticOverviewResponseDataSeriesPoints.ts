import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOverviewResponseDataSeriesPoints {
  date: string;
  netSalesCents: number;
  netProfitCents: number;
  unitsSold: number;
  listedCount: number;
}

export function GetAnalyticOverviewResponseDataSeriesPointsFromJSON(json: any): GetAnalyticOverviewResponseDataSeriesPoints {
  return GetAnalyticOverviewResponseDataSeriesPointsFromJSONTyped(json, false);
}

export function GetAnalyticOverviewResponseDataSeriesPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponseDataSeriesPoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': json['netProfitCents'],
    'unitsSold': json['unitsSold'],
    'listedCount': json['listedCount'],
  };
}

export function GetAnalyticOverviewResponseDataSeriesPointsToJSON(value?: GetAnalyticOverviewResponseDataSeriesPoints | null): any {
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
    'listedCount': value.listedCount,
  };
}

