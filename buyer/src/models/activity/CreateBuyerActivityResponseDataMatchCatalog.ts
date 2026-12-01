export interface CreateBuyerActivityResponseDataMatchCatalog {
	skuId: string;
	name: string;
	brand?: string | null;
}
export function CreateBuyerActivityResponseDataMatchCatalogFromJSON(json: any): CreateBuyerActivityResponseDataMatchCatalog {
	return CreateBuyerActivityResponseDataMatchCatalogFromJSONTyped(json, false);
}
export function CreateBuyerActivityResponseDataMatchCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponseDataMatchCatalog {
	if (json == null) return json;
	return {
		'skuId': json['skuId'],
		'name': json['name'],
		'brand': json['brand'] ?? undefined,
	};
}
export function CreateBuyerActivityResponseDataMatchCatalogToJSON(value?: CreateBuyerActivityResponseDataMatchCatalog | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'name': value.name,
		'brand': value.brand,
	};
}
