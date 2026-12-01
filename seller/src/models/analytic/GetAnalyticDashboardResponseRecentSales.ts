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
	if (json == null) return json;
	return {
		'saleId': json['saleId'],
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'detailsPending': json['detailsPending'],
		'salePrice': json['salePrice'] ?? undefined,
		'platformFee': json['platformFee'] ?? undefined,
		'shippingCost': json['shippingCost'] ?? undefined,
		'costOfGoods': json['costOfGoods'] ?? undefined,
		'netProfit': json['netProfit'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'itemImage': json['itemImage'] ?? undefined,
	};
}
export function GetAnalyticDashboardResponseRecentSalesToJSON(value?: GetAnalyticDashboardResponseRecentSales | null): any {
	if (value == null) return value;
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
