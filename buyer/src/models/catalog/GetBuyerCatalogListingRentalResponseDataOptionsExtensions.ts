export interface GetBuyerCatalogListingRentalResponseDataOptionsExtensions {
	allowed: boolean;
	perDayCents?: number | null;
	autoApprove: boolean;
}
export function GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsExtensions {
	return GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsExtensions {
	if (json == null) return json;
	return {
		'allowed': json['allowed'],
		'perDayCents': json['perDayCents'] ?? undefined,
		'autoApprove': json['autoApprove'],
	};
}
export function GetBuyerCatalogListingRentalResponseDataOptionsExtensionsToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsExtensions | null): any {
	if (value == null) return value;
	return {
		'allowed': value.allowed,
		'perDayCents': value.perDayCents,
		'autoApprove': value.autoApprove,
	};
}
