/** Attributes the device is confident about. */
export interface CreateBuyerLockonObserveRequestAttributes {
	brand?: string;
	model?: string;
	size?: string;
	colour?: string;
	tokens?: Array<string>;
}
export function CreateBuyerLockonObserveRequestAttributesFromJSON(json: any): CreateBuyerLockonObserveRequestAttributes {
	return CreateBuyerLockonObserveRequestAttributesFromJSONTyped(json, false);
}
export function CreateBuyerLockonObserveRequestAttributesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonObserveRequestAttributes {
	if (json == null) return json;
	return {
		'brand': json['brand'] ?? undefined,
		'model': json['model'] ?? undefined,
		'size': json['size'] ?? undefined,
		'colour': json['colour'] ?? undefined,
		'tokens': json['tokens'] ?? undefined,
	};
}
export function CreateBuyerLockonObserveRequestAttributesToJSON(value?: CreateBuyerLockonObserveRequestAttributes | null): any {
	if (value == null) return value;
	return {
		'brand': value.brand,
		'model': value.model,
		'size': value.size,
		'colour': value.colour,
		'tokens': value.tokens,
	};
}
