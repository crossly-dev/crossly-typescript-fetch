export interface CreateWholesaleCatalogItemRequestItems {
	platformListingId: string;
	restockEta?: string | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: CreateWholesaleCatalogItemRequestItemsPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	maxPerOrder?: number | null;
	backorder?: CreateWholesaleCatalogItemRequestItemsBackorderEnum;
	wholesalePriceCents?: number | null;
	minOrderQuantity?: number | null;
	casePack?: number | null;
	source?: CreateWholesaleCatalogItemRequestItemsSourceEnum;
}
export enum CreateWholesaleCatalogItemRequestItemsPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum CreateWholesaleCatalogItemRequestItemsBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}/**
*/
export enum CreateWholesaleCatalogItemRequestItemsSourceEnum {
	Vault = 'vault',
	Listing = 'listing'
}
export function CreateWholesaleCatalogItemRequestItemsFromJSON(json: any): CreateWholesaleCatalogItemRequestItems {
	return CreateWholesaleCatalogItemRequestItemsFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogItemRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemRequestItems {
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
		'source': json['source'] ?? undefined,
	};
}
export function CreateWholesaleCatalogItemRequestItemsToJSON(value?: CreateWholesaleCatalogItemRequestItems | null): any {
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
		'source': value.source,
	};
}
