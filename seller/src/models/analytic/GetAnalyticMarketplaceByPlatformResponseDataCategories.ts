export interface GetAnalyticMarketplaceByPlatformResponseDataCategories {
	key: string;
	label: string;
	unitsSold: number;
	netSalesCents: number;
	netProfitCents?: number | null;
}
export function GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataCategories {
	return GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseDataCategoriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataCategories {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'unitsSold': json['unitsSold'],
		'netSalesCents': json['netSalesCents'],
		'netProfitCents': json['netProfitCents'] ?? undefined,
	};
}
export function GetAnalyticMarketplaceByPlatformResponseDataCategoriesToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataCategories | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'unitsSold': value.unitsSold,
		'netSalesCents': value.netSalesCents,
		'netProfitCents': value.netProfitCents,
	};
}
