import { exists, mapValues } from '../../runtime.ts';
export interface ListInsightByPlatformItem {
  platform: string;
  sales: number;
  grossCents: number;
  avgDaysToSale?: number | null;
  avgSaleCents?: number | null;
  netCents: number;
  netProfitCents?: number | null;
}

export function ListInsightByPlatformItemFromJSON(json: any): ListInsightByPlatformItem {
  return ListInsightByPlatformItemFromJSONTyped(json, false);
}

export function ListInsightByPlatformItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInsightByPlatformItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'sales': json['sales'],
    'grossCents': json['gross_cents'],
    'avgDaysToSale': !exists(json, 'avg_days_to_sale') ? undefined : json['avg_days_to_sale'],
    'avgSaleCents': !exists(json, 'avg_sale_cents') ? undefined : json['avg_sale_cents'],
    'netCents': json['net_cents'],
    'netProfitCents': !exists(json, 'net_profit_cents') ? undefined : json['net_profit_cents'],
  };
}

export function ListInsightByPlatformItemToJSON(value?: ListInsightByPlatformItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'sales': value.sales,
    'gross_cents': value.grossCents,
    'avg_days_to_sale': value.avgDaysToSale,
    'avg_sale_cents': value.avgSaleCents,
    'net_cents': value.netCents,
    'net_profit_cents': value.netProfitCents,
  };
}

