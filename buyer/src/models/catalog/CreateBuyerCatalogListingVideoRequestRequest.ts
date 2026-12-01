export interface CreateBuyerCatalogListingVideoRequestRequest {
	note?: string | null;
}
export function CreateBuyerCatalogListingVideoRequestRequestFromJSON(json: any): CreateBuyerCatalogListingVideoRequestRequest {
	return CreateBuyerCatalogListingVideoRequestRequestFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingVideoRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingVideoRequestRequest {
	if (json == null) return json;
	return {
		'note': json['note'] ?? undefined,
	};
}
export function CreateBuyerCatalogListingVideoRequestRequestToJSON(value?: CreateBuyerCatalogListingVideoRequestRequest | null): any {
	if (value == null) return value;
	return {
		'note': value.note,
	};
}
