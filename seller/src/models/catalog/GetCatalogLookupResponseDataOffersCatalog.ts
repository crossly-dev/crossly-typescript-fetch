export interface GetCatalogLookupResponseDataOffersCatalog {
	skuId: string;
	name: string;
	brand?: string | null;
}
export function GetCatalogLookupResponseDataOffersCatalogFromJSON(json: any): GetCatalogLookupResponseDataOffersCatalog {
	return GetCatalogLookupResponseDataOffersCatalogFromJSONTyped(json, false);
}
export function GetCatalogLookupResponseDataOffersCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponseDataOffersCatalog {
	if (json == null) return json;
	return {
		'skuId': json['skuId'],
		'name': json['name'],
		'brand': json['brand'] ?? undefined,
	};
}
export function GetCatalogLookupResponseDataOffersCatalogToJSON(value?: GetCatalogLookupResponseDataOffersCatalog | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'name': value.name,
		'brand': value.brand,
	};
}
