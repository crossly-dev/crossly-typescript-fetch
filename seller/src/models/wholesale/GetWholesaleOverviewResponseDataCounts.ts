export interface GetWholesaleOverviewResponseDataCounts {
	catalogs: number;
	listedCatalogs: number;
	items: number;
	pricedItems: number;
}
export function GetWholesaleOverviewResponseDataCountsFromJSON(json: any): GetWholesaleOverviewResponseDataCounts {
	return GetWholesaleOverviewResponseDataCountsFromJSONTyped(json, false);
}
export function GetWholesaleOverviewResponseDataCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseDataCounts {
	if (json == null) return json;
	return {
		'catalogs': json['catalogs'],
		'listedCatalogs': json['listedCatalogs'],
		'items': json['items'],
		'pricedItems': json['pricedItems'],
	};
}
export function GetWholesaleOverviewResponseDataCountsToJSON(value?: GetWholesaleOverviewResponseDataCounts | null): any {
	if (value == null) return value;
	return {
		'catalogs': value.catalogs,
		'listedCatalogs': value.listedCatalogs,
		'items': value.items,
		'pricedItems': value.pricedItems,
	};
}
