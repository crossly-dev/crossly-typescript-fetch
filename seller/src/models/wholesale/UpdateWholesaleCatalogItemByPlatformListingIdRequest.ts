export interface UpdateWholesaleCatalogItemByPlatformListingIdRequest {
	restockEta?: string | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: UpdateWholesaleCatalogItemByPlatformListingIdRequestPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	maxPerOrder?: number | null;
	backorder?: UpdateWholesaleCatalogItemByPlatformListingIdRequestBackorderEnum;
	wholesalePriceCents?: number | null;
	minOrderQuantity?: number | null;
	casePack?: number | null;
}
export enum UpdateWholesaleCatalogItemByPlatformListingIdRequestPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum UpdateWholesaleCatalogItemByPlatformListingIdRequestBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}
export function UpdateWholesaleCatalogItemByPlatformListingIdRequestFromJSON(json: any): UpdateWholesaleCatalogItemByPlatformListingIdRequest {
	return UpdateWholesaleCatalogItemByPlatformListingIdRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleCatalogItemByPlatformListingIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemByPlatformListingIdRequest {
	if (json == null) return json;
	return {
		'restockEta': json['restockEta'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'verifiedOnly': json['verifiedOnly'] ?? undefined,
		'priceVisibility': json['priceVisibility'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'maxPerOrder': json['maxPerOrder'] ?? undefined,
		'backorder': json['backorder'] ?? undefined,
		'wholesalePriceCents': json['wholesalePriceCents'] ?? undefined,
		'minOrderQuantity': json['minOrderQuantity'] ?? undefined,
		'casePack': json['casePack'] ?? undefined,
	};
}
export function UpdateWholesaleCatalogItemByPlatformListingIdRequestToJSON(value?: UpdateWholesaleCatalogItemByPlatformListingIdRequest | null): any {
	if (value == null) return value;
	return {
		'restockEta': value.restockEta,
		'leadTimeDays': value.leadTimeDays,
		'verifiedOnly': value.verifiedOnly,
		'priceVisibility': value.priceVisibility,
		'returnPresetId': value.returnPresetId,
		'paymentPresetId': value.paymentPresetId,
		'shippingPresetId': value.shippingPresetId,
		'maxPerOrder': value.maxPerOrder,
		'backorder': value.backorder,
		'wholesalePriceCents': value.wholesalePriceCents,
		'minOrderQuantity': value.minOrderQuantity,
		'casePack': value.casePack,
	};
}
