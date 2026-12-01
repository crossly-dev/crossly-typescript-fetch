export interface GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut {
	count: number;
	guidance?: string | null;
}
export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut {
	return GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut {
	if (json == null) return json;
	return {
		'count': json['count'],
		'guidance': json['guidance'] ?? undefined,
	};
}
export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'guidance': value.guidance,
	};
}
