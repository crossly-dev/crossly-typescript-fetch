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
	if (json == null) return json;
	return {
		'saleId': json['saleId'],
		'platform': json['platform'],
		'salePrice': json['salePrice'] ?? undefined,
		'netProfit': json['netProfit'] ?? undefined,
		'revenue': json['revenue'],
		'itemTitle': json['itemTitle'] ?? undefined,
		'itemImage': json['itemImage'] ?? undefined,
	};
}
export function GetAnalyticDashboardResponseTop5ItemsByRevenueToJSON(value?: GetAnalyticDashboardResponseTop5ItemsByRevenue | null): any {
	if (value == null) return value;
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
