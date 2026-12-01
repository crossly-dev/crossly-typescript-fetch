import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOverviewResponseDataSeriesCompare {
  date: string;
  netSalesCents: number;
  netProfitCents: number;
}

export function GetAnalyticOverviewResponseDataSeriesCompareFromJSON(json: any): GetAnalyticOverviewResponseDataSeriesCompare {
  return GetAnalyticOverviewResponseDataSeriesCompareFromJSONTyped(json, false);
}

export function GetAnalyticOverviewResponseDataSeriesCompareFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponseDataSeriesCompare {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': json['netProfitCents'],
  };
}

export function GetAnalyticOverviewResponseDataSeriesCompareToJSON(value?: GetAnalyticOverviewResponseDataSeriesCompare | null): any {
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
  };
}

