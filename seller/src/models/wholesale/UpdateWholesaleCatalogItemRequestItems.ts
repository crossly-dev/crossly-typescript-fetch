export interface UpdateWholesaleCatalogItemRequestItems {
	platformListingId: string;
	restockEta?: string | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: UpdateWholesaleCatalogItemRequestItemsPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	maxPerOrder?: number | null;
	backorder?: UpdateWholesaleCatalogItemRequestItemsBackorderEnum;
	wholesalePriceCents?: number | null;
	minOrderQuantity?: number | null;
	casePack?: number | null;
}
export enum UpdateWholesaleCatalogItemRequestItemsPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum UpdateWholesaleCatalogItemRequestItemsBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}
export function UpdateWholesaleCatalogItemRequestItemsFromJSON(json: any): UpdateWholesaleCatalogItemRequestItems {
	return UpdateWholesaleCatalogItemRequestItemsFromJSONTyped(json, false);
}
export function UpdateWholesaleCatalogItemRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemRequestItems {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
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
export function UpdateWholesaleCatalogItemRequestItemsToJSON(value?: UpdateWholesaleCatalogItemRequestItems | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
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
