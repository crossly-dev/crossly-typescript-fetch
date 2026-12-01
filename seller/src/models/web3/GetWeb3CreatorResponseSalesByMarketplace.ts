export interface GetWeb3CreatorResponseSalesByMarketplace {
	marketplace: string;
	count: number;
	volumeWei: string;
}
export function GetWeb3CreatorResponseSalesByMarketplaceFromJSON(json: any): GetWeb3CreatorResponseSalesByMarketplace {
	return GetWeb3CreatorResponseSalesByMarketplaceFromJSONTyped(json, false);
}
export function GetWeb3CreatorResponseSalesByMarketplaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CreatorResponseSalesByMarketplace {
	if (json == null) return json;
	return {
		'marketplace': json['marketplace'],
		'count': json['count'],
		'volumeWei': json['volumeWei'],
	};
}
export function GetWeb3CreatorResponseSalesByMarketplaceToJSON(value?: GetWeb3CreatorResponseSalesByMarketplace | null): any {
	if (value == null) return value;
	return {
		'marketplace': value.marketplace,
		'count': value.count,
		'volumeWei': value.volumeWei,
	};
}
