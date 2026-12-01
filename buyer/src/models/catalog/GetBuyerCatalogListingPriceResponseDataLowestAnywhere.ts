export interface GetBuyerCatalogListingPriceResponseDataLowestAnywhere {
	platforms: Array<string>;
	platformNames?: Array<string> | null;
}
export function GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSON(json: any): GetBuyerCatalogListingPriceResponseDataLowestAnywhere {
	return GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponseDataLowestAnywhere {
	if (json == null) return json;
	return {
		'platforms': json['platforms'],
		'platformNames': json['platformNames'] ?? undefined,
	};
}
export function GetBuyerCatalogListingPriceResponseDataLowestAnywhereToJSON(value?: GetBuyerCatalogListingPriceResponseDataLowestAnywhere | null): any {
	if (value == null) return value;
	return {
		'platforms': value.platforms,
		'platformNames': value.platformNames,
	};
}
