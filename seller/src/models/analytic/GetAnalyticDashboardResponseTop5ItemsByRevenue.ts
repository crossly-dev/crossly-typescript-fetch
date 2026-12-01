import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseTop5ItemsByRevenue {
  saleId: string;
  platform: string;
  salePrice?: number | null;
  netProfit?: number | null;
  revenue: number;
  itemTitle?: string | null;
  itemImage?: string | null;
}

export function GetAnalyticDashboardResponseTop5ItemsByRevenueFromJSON(json: any): GetAnalyticDashboardResponseTop5ItemsByRevenue {
  return GetAnalyticDashboardResponseTop5ItemsByRevenueFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseTop5ItemsByRevenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseTop5ItemsByRevenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleId': json['saleId'],
    'platform': json['platform'],
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'netProfit': !exists(json, 'netProfit') ? undefined : json['netProfit'],
    'revenue': json['revenue'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'itemImage': !exists(json, 'itemImage') ? undefined : json['itemImage'],
  };
}

export function GetAnalyticDashboardResponseTop5ItemsByRevenueToJSON(value?: GetAnalyticDashboardResponseTop5ItemsByRevenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleId': value.saleId,
    'platform': value.platform,
    'salePrice': value.salePrice,
    'netProfit': value.netProfit,
    'revenue': value.revenue,
    'itemTitle': value.itemTitle,
    'itemImage': value.itemImage,
  };
}

