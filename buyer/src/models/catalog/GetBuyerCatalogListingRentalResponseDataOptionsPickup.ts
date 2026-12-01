export interface GetBuyerCatalogListingRentalResponseDataOptionsPickup {
	enabled: boolean;
	address?: string | null;
	windows?: string | null;
}
export function GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsPickup {
	return GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsPickup {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'address': json['address'] ?? undefined,
		'windows': json['windows'] ?? undefined,
	};
}
export function GetBuyerCatalogListingRentalResponseDataOptionsPickupToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsPickup | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'address': value.address,
		'windows': value.windows,
	};
}
