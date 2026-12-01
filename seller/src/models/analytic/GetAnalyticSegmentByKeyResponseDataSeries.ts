import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticSegmentByKeyResponseDataSeries {
  date: string;
  netSalesCents: number;
  unitsSold: number;
  listedCount: number;
}

export function GetAnalyticSegmentByKeyResponseDataSeriesFromJSON(json: any): GetAnalyticSegmentByKeyResponseDataSeries {
  return GetAnalyticSegmentByKeyResponseDataSeriesFromJSONTyped(json, false);
}

export function GetAnalyticSegmentByKeyResponseDataSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentByKeyResponseDataSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'netSalesCents': json['netSalesCents'],
    'unitsSold': json['unitsSold'],
    'listedCount': json['listedCount'],
  };
}

export function GetAnalyticSegmentByKeyResponseDataSeriesToJSON(value?: GetAnalyticSegmentByKeyResponseDataSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'netSalesCents': value.netSalesCents,
    'unitsSold': value.unitsSold,
    'listedCount': value.listedCount,
  };
}

