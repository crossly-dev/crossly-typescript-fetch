export interface GetBuyerCatalogListingShippingResponseInternational {
	offered: boolean;
	excludes: Array<string>;
	importChargesNote: boolean;
}
export function GetBuyerCatalogListingShippingResponseInternationalFromJSON(json: any): GetBuyerCatalogListingShippingResponseInternational {
	return GetBuyerCatalogListingShippingResponseInternationalFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingShippingResponseInternationalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingShippingResponseInternational {
	if (json == null) return json;
	return {
		'offered': json['offered'],
		'excludes': json['excludes'],
		'importChargesNote': json['importChargesNote'],
	};
}
export function GetBuyerCatalogListingShippingResponseInternationalToJSON(value?: GetBuyerCatalogListingShippingResponseInternational | null): any {
	if (value == null) return value;
	return {
		'offered': value.offered,
		'excludes': value.excludes,
		'importChargesNote': value.importChargesNote,
	};
}
