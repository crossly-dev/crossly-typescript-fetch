import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseRecentSales {
  saleId: string;
  platform: string;
  platformOrderId?: string | null;
  detailsPending: boolean;
  salePrice?: number | null;
  platformFee?: number | null;
  shippingCost?: number | null;
  costOfGoods?: number | null;
  netProfit?: number | null;
  itemTitle?: string | null;
  itemImage?: string | null;
}

export function GetAnalyticDashboardResponseRecentSalesFromJSON(json: any): GetAnalyticDashboardResponseRecentSales {
  return GetAnalyticDashboardResponseRecentSalesFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseRecentSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseRecentSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleId': json['saleId'],
    'platform': json['platform'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'detailsPending': json['detailsPending'],
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'platformFee': !exists(json, 'platformFee') ? undefined : json['platformFee'],
    'shippingCost': !exists(json, 'shippingCost') ? undefined : json['shippingCost'],
    'costOfGoods': !exists(json, 'costOfGoods') ? undefined : json['costOfGoods'],
    'netProfit': !exists(json, 'netProfit') ? undefined : json['netProfit'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'itemImage': !exists(json, 'itemImage') ? undefined : json['itemImage'],
  };
}

export function GetAnalyticDashboardResponseRecentSalesToJSON(value?: GetAnalyticDashboardResponseRecentSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleId': value.saleId,
    'platform': value.platform,
    'platformOrderId': value.platformOrderId,
    'detailsPending': value.detailsPending,
    'salePrice': value.salePrice,
    'platformFee': value.platformFee,
    'shippingCost': value.shippingCost,
    'costOfGoods': value.costOfGoods,
    'netProfit': value.netProfit,
    'itemTitle': value.itemTitle,
    'itemImage': value.itemImage,
  };
}

