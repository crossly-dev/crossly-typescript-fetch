import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticSummaryResponse {
  days: number;
  sales: number;
  revenue: number;
  fees: number;
  pendingDetailsCount: number;
  unitsSold: number;
  netSalesCents: number;
  feesCents: number;
  netProfitCents?: number | null;
}

export function GetAnalyticSummaryResponseFromJSON(json: any): GetAnalyticSummaryResponse {
  return GetAnalyticSummaryResponseFromJSONTyped(json, false);
}

export function GetAnalyticSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSummaryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'sales': json['sales'],
    'revenue': json['revenue'],
    'fees': json['fees'],
    'pendingDetailsCount': json['pendingDetailsCount'],
    'unitsSold': json['unitsSold'],
    'netSalesCents': json['netSalesCents'],
    'feesCents': json['feesCents'],
    'netProfitCents': !exists(json, 'netProfitCents') ? undefined : json['netProfitCents'],
  };
}

export function GetAnalyticSummaryResponseToJSON(value?: GetAnalyticSummaryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'sales': value.sales,
    'revenue': value.revenue,
    'fees': value.fees,
    'pendingDetailsCount': value.pendingDetailsCount,
    'unitsSold': value.unitsSold,
    'netSalesCents': value.netSalesCents,
    'feesCents': value.feesCents,
    'netProfitCents': value.netProfitCents,
  };
}

