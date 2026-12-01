export interface CreateVariationGroupGenerateRequestOptions {
	value: string;
	price?: number | null;
	quantity?: number | null;
	sku?: string | null;
}
export function CreateVariationGroupGenerateRequestOptionsFromJSON(json: any): CreateVariationGroupGenerateRequestOptions {
	return CreateVariationGroupGenerateRequestOptionsFromJSONTyped(json, false);
}
export function CreateVariationGroupGenerateRequestOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateRequestOptions {
	if (json == null) return json;
	return {
		'value': json['value'],
		'price': json['price'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'sku': json['sku'] ?? undefined,
	};
}
export function CreateVariationGroupGenerateRequestOptionsToJSON(value?: CreateVariationGroupGenerateRequestOptions | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'price': value.price,
		'quantity': value.quantity,
		'sku': value.sku,
	};
}
