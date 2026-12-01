export interface GetBuyerCatalogListingPriceResponseDataPriceMatch {
	listPriceCents: number;
	platform: string;
	platformName?: string | null;
}
export function GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSON(json: any): GetBuyerCatalogListingPriceResponseDataPriceMatch {
	return GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponseDataPriceMatch {
	if (json == null) return json;
	return {
		'listPriceCents': json['listPriceCents'],
		'platform': json['platform'],
		'platformName': json['platformName'] ?? undefined,
	};
}
export function GetBuyerCatalogListingPriceResponseDataPriceMatchToJSON(value?: GetBuyerCatalogListingPriceResponseDataPriceMatch | null): any {
	if (value == null) return value;
	return {
		'listPriceCents': value.listPriceCents,
		'platform': value.platform,
		'platformName': value.platformName,
	};
}
