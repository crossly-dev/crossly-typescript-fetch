export interface ListCatalogMatchesItemProduct {
	id: string;
	name: string;
	brand?: string | null;
	imageUrl?: string | null;
	categorySlug?: string | null;
	styleCode?: string | null;
}
export function ListCatalogMatchesItemProductFromJSON(json: any): ListCatalogMatchesItemProduct {
	return ListCatalogMatchesItemProductFromJSONTyped(json, false);
}
export function ListCatalogMatchesItemProductFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesItemProduct {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'brand': json['brand'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'categorySlug': json['categorySlug'] ?? undefined,
		'styleCode': json['styleCode'] ?? undefined,
	};
}
export function ListCatalogMatchesItemProductToJSON(value?: ListCatalogMatchesItemProduct | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'brand': value.brand,
		'imageUrl': value.imageUrl,
		'categorySlug': value.categorySlug,
		'styleCode': value.styleCode,
	};
}
