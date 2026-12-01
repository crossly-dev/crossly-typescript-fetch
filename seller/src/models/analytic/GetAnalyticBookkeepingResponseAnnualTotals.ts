import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticBookkeepingResponseAnnualTotals {
  grossSales: number;
  refunds: number;
  revenue: number;
  cogs: number;
  platformFees: number;
  shippingCosts: number;
  mileage: number;
  otherExpenses: number;
  netProfit: number;
}

export function GetAnalyticBookkeepingResponseAnnualTotalsFromJSON(json: any): GetAnalyticBookkeepingResponseAnnualTotals {
  return GetAnalyticBookkeepingResponseAnnualTotalsFromJSONTyped(json, false);
}

export function GetAnalyticBookkeepingResponseAnnualTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBookkeepingResponseAnnualTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grossSales': json['grossSales'],
    'refunds': json['refunds'],
    'revenue': json['revenue'],
    'cogs': json['cogs'],
    'platformFees': json['platformFees'],
    'shippingCosts': json['shippingCosts'],
    'mileage': json['mileage'],
    'otherExpenses': json['otherExpenses'],
    'netProfit': json['netProfit'],
  };
}

export function GetAnalyticBookkeepingResponseAnnualTotalsToJSON(value?: GetAnalyticBookkeepingResponseAnnualTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grossSales': value.grossSales,
    'refunds': value.refunds,
    'revenue': value.revenue,
    'cogs': value.cogs,
    'platformFees': value.platformFees,
    'shippingCosts': value.shippingCosts,
    'mileage': value.mileage,
    'otherExpenses': value.otherExpenses,
    'netProfit': value.netProfit,
  };
}

