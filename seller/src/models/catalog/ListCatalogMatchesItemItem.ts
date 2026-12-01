export interface ListCatalogMatchesItemItem {
	title: string;
	imageUrl?: string | null;
	brand?: string | null;
	size?: string | null;
}
export function ListCatalogMatchesItemItemFromJSON(json: any): ListCatalogMatchesItemItem {
	return ListCatalogMatchesItemItemFromJSONTyped(json, false);
}
export function ListCatalogMatchesItemItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesItemItem {
	if (json == null) return json;
	return {
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'size': json['size'] ?? undefined,
	};
}
export function ListCatalogMatchesItemItemToJSON(value?: ListCatalogMatchesItemItem | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'imageUrl': value.imageUrl,
		'brand': value.brand,
		'size': value.size,
	};
}
