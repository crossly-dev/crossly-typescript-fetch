export interface UpdateProductFeedItemRequest {
	title?: string | null;
	description?: string | null;
	brand?: string | null;
	gtin?: string | null;
	mpn?: string | null;
	googleProductCategory?: string | null;
	condition?: UpdateProductFeedItemRequestConditionEnum;
	customLabel0?: string | null;
	customLabel1?: string | null;
	customLabel2?: string | null;
	customLabel3?: string | null;
	customLabel4?: string | null;
}
export enum UpdateProductFeedItemRequestConditionEnum {
	New = 'new',
	Refurbished = 'refurbished',
	Used = 'used'
}
export function UpdateProductFeedItemRequestFromJSON(json: any): UpdateProductFeedItemRequest {
	return UpdateProductFeedItemRequestFromJSONTyped(json, false);
}
export function UpdateProductFeedItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductFeedItemRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'gtin': json['gtin'] ?? undefined,
		'mpn': json['mpn'] ?? undefined,
		'googleProductCategory': json['googleProductCategory'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'customLabel0': json['customLabel0'] ?? undefined,
		'customLabel1': json['customLabel1'] ?? undefined,
		'customLabel2': json['customLabel2'] ?? undefined,
		'customLabel3': json['customLabel3'] ?? undefined,
		'customLabel4': json['customLabel4'] ?? undefined,
	};
}
export function UpdateProductFeedItemRequestToJSON(value?: UpdateProductFeedItemRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'brand': value.brand,
		'gtin': value.gtin,
		'mpn': value.mpn,
		'googleProductCategory': value.googleProductCategory,
		'condition': value.condition,
		'customLabel0': value.customLabel0,
		'customLabel1': value.customLabel1,
		'customLabel2': value.customLabel2,
		'customLabel3': value.customLabel3,
		'customLabel4': value.customLabel4,
	};
}
