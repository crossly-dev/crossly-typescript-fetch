export interface ListWeb3AlertsItemCollection {
	name?: string | null;
	slug?: string | null;
	imageUrl?: string | null;
}
export function ListWeb3AlertsItemCollectionFromJSON(json: any): ListWeb3AlertsItemCollection {
	return ListWeb3AlertsItemCollectionFromJSONTyped(json, false);
}
export function ListWeb3AlertsItemCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AlertsItemCollection {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListWeb3AlertsItemCollectionToJSON(value?: ListWeb3AlertsItemCollection | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'slug': value.slug,
		'imageUrl': value.imageUrl,
	};
}
