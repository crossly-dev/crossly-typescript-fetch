import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticByPlatformResponseBreakdown {
  platform: string;
  sales: number;
  revenue: number;
  fees: number;
  netProfit: number;
  pendingDetailsCount: number;
  netSalesCents: number;
  feesCents: number;
  netProfitCents: number;
  share: number;
}

export function GetAnalyticByPlatformResponseBreakdownFromJSON(json: any): GetAnalyticByPlatformResponseBreakdown {
  return GetAnalyticByPlatformResponseBreakdownFromJSONTyped(json, false);
}

export function GetAnalyticByPlatformResponseBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticByPlatformResponseBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'sales': json['sales'],
    'revenue': json['revenue'],
    'fees': json['fees'],
    'netProfit': json['netProfit'],
    'pendingDetailsCount': json['pendingDetailsCount'],
    'netSalesCents': json['netSalesCents'],
    'feesCents': json['feesCents'],
    'netProfitCents': json['netProfitCents'],
    'share': json['share'],
  };
}

export function GetAnalyticByPlatformResponseBreakdownToJSON(value?: GetAnalyticByPlatformResponseBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'sales': value.sales,
    'revenue': value.revenue,
    'fees': value.fees,
    'netProfit': value.netProfit,
    'pendingDetailsCount': value.pendingDetailsCount,
    'netSalesCents': value.netSalesCents,
    'feesCents': value.feesCents,
    'netProfitCents': value.netProfitCents,
    'share': value.share,
  };
}

