export interface GetVaultMarketBullionKeyResponseProducts {
	variantId: string;
	skuId: string;
	name: string;
	label?: string | null;
	imageUrl?: string | null;
	brand?: string | null;
	model?: string | null;
}
export function GetVaultMarketBullionKeyResponseProductsFromJSON(json: any): GetVaultMarketBullionKeyResponseProducts {
	return GetVaultMarketBullionKeyResponseProductsFromJSONTyped(json, false);
}
export function GetVaultMarketBullionKeyResponseProductsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionKeyResponseProducts {
	if (json == null) return json;
	return {
		'variantId': json['variantId'],
		'skuId': json['skuId'],
		'name': json['name'],
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'model': json['model'] ?? undefined,
	};
}
export function GetVaultMarketBullionKeyResponseProductsToJSON(value?: GetVaultMarketBullionKeyResponseProducts | null): any {
	if (value == null) return value;
	return {
		'variantId': value.variantId,
		'skuId': value.skuId,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'brand': value.brand,
		'model': value.model,
	};
}
