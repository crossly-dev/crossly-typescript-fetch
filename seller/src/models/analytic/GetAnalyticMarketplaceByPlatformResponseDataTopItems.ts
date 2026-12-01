export interface GetAnalyticMarketplaceByPlatformResponseDataTopItems {
	listingId?: string | null;
	saleId: string;
	title: string;
	imageUrl?: string | null;
	platform: string;
	netSalesCents: number;
	netProfitCents?: number | null;
	soldAt: string;
}
export function GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataTopItems {
	return GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataTopItems {
	if (json == null) return json;
	return {
		'listingId': json['listingId'] ?? undefined,
		'saleId': json['saleId'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'platform': json['platform'],
		'netSalesCents': json['netSalesCents'],
		'netProfitCents': json['netProfitCents'] ?? undefined,
		'soldAt': json['soldAt'],
	};
}
export function GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataTopItems | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'saleId': value.saleId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'platform': value.platform,
		'netSalesCents': value.netSalesCents,
		'netProfitCents': value.netProfitCents,
		'soldAt': value.soldAt,
	};
}
