export interface UpdateBuyerRegistryItemResponseData {
	platformListingId: string;
	desiredQty: number;
}
export function UpdateBuyerRegistryItemResponseDataFromJSON(json: any): UpdateBuyerRegistryItemResponseData {
	return UpdateBuyerRegistryItemResponseDataFromJSONTyped(json, false);
}
export function UpdateBuyerRegistryItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerRegistryItemResponseData {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'desiredQty': json['desiredQty'],
	};
}
export function UpdateBuyerRegistryItemResponseDataToJSON(value?: UpdateBuyerRegistryItemResponseData | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'desiredQty': value.desiredQty,
	};
}
