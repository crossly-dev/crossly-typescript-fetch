export interface UpdateWholesaleCatalogItemRequestSet {
	pctOffRetailBps?: number;
	restockEta?: string | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: UpdateWholesaleCatalogItemRequestSetPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	maxPerOrder?: number | null;
	backorder?: UpdateWholesaleCatalogItemRequestSetBackorderEnum;
	wholesalePriceCents?: number | null;
	minOrderQuantity?: number | null;
	casePack?: number | null;
}
export enum UpdateWholesaleCatalogItemRequestSetPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum UpdateWholesaleCatalogItemRequestSetBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}
export function UpdateWholesaleCatalogItemRequestSetFromJSON(json: any): UpdateWholesaleCatalogItemRequestSet {
	return UpdateWholesaleCatalogItemRequestSetFromJSONTyped(json, false);
}
export function UpdateWholesaleCatalogItemRequestSetFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemRequestSet {
	if (json == null) return json;
	return {
		'pctOffRetailBps': json['pctOffRetailBps'] ?? undefined,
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
export function UpdateWholesaleCatalogItemRequestSetToJSON(value?: UpdateWholesaleCatalogItemRequestSet | null): any {
	if (value == null) return value;
	return {
		'pctOffRetailBps': value.pctOffRetailBps,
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
