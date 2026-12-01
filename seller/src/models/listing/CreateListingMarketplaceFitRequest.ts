export interface CreateListingMarketplaceFitRequest {
	listingIds?: Array<string>;
	categoryId?: string;
	brand?: string;
	price?: number;
	platforms?: Array<string>;
}
export function CreateListingMarketplaceFitRequestFromJSON(json: any): CreateListingMarketplaceFitRequest {
	return CreateListingMarketplaceFitRequestFromJSONTyped(json, false);
}
export function CreateListingMarketplaceFitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMarketplaceFitRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'] ?? undefined,
		'categoryId': json['categoryId'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'price': json['price'] ?? undefined,
		'platforms': json['platforms'] ?? undefined,
	};
}
export function CreateListingMarketplaceFitRequestToJSON(value?: CreateListingMarketplaceFitRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'categoryId': value.categoryId,
		'brand': value.brand,
		'price': value.price,
		'platforms': value.platforms,
	};
}
