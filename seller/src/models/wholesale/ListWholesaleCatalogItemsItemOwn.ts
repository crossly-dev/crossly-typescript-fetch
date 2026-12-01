/** 1120: the item's own cascade values (null = inherit). */
export interface ListWholesaleCatalogItemsItemOwn {
	moq?: number | null;
	casePack?: number | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: ListWholesaleCatalogItemsItemOwnPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	orderMinCents?: number | null;
	maxPerOrder?: number | null;
	backorder?: ListWholesaleCatalogItemsItemOwnBackorderEnum;
	restockEta?: string | null;
}
export enum ListWholesaleCatalogItemsItemOwnPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum ListWholesaleCatalogItemsItemOwnBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}
export function ListWholesaleCatalogItemsItemOwnFromJSON(json: any): ListWholesaleCatalogItemsItemOwn {
	return ListWholesaleCatalogItemsItemOwnFromJSONTyped(json, false);
}
export function ListWholesaleCatalogItemsItemOwnFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItemOwn {
	if (json == null) return json;
	return {
		'moq': json['moq'] ?? undefined,
		'casePack': json['casePack'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'verifiedOnly': json['verifiedOnly'] ?? undefined,
		'priceVisibility': json['priceVisibility'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'orderMinCents': json['orderMinCents'] ?? undefined,
		'maxPerOrder': json['maxPerOrder'] ?? undefined,
		'backorder': json['backorder'] ?? undefined,
		'restockEta': json['restockEta'] ?? undefined,
	};
}
export function ListWholesaleCatalogItemsItemOwnToJSON(value?: ListWholesaleCatalogItemsItemOwn | null): any {
	if (value == null) return value;
	return {
		'moq': value.moq,
		'casePack': value.casePack,
		'leadTimeDays': value.leadTimeDays,
		'verifiedOnly': value.verifiedOnly,
		'priceVisibility': value.priceVisibility,
		'returnPresetId': value.returnPresetId,
		'paymentPresetId': value.paymentPresetId,
		'shippingPresetId': value.shippingPresetId,
		'orderMinCents': value.orderMinCents,
		'maxPerOrder': value.maxPerOrder,
		'backorder': value.backorder,
		'restockEta': value.restockEta,
	};
}
