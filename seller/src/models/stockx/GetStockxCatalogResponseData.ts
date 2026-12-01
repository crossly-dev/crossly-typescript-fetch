export interface GetStockxCatalogResponseData {
	productId: string;
	title: string;
	brand?: string | null;
	styleId?: string | null;
	productType?: string | null;
	urlKey?: string | null;
	imageUrl?: string | null;
}
export function GetStockxCatalogResponseDataFromJSON(json: any): GetStockxCatalogResponseData {
	return GetStockxCatalogResponseDataFromJSONTyped(json, false);
}
export function GetStockxCatalogResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStockxCatalogResponseData {
	if (json == null) return json;
	return {
		'productId': json['productId'],
		'title': json['title'],
		'brand': json['brand'] ?? undefined,
		'styleId': json['styleId'] ?? undefined,
		'productType': json['productType'] ?? undefined,
		'urlKey': json['urlKey'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function GetStockxCatalogResponseDataToJSON(value?: GetStockxCatalogResponseData | null): any {
	if (value == null) return value;
	return {
		'productId': value.productId,
		'title': value.title,
		'brand': value.brand,
		'styleId': value.styleId,
		'productType': value.productType,
		'urlKey': value.urlKey,
		'imageUrl': value.imageUrl,
	};
}
