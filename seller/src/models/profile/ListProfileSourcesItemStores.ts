export interface ListProfileSourcesItemStores {
	id: string;
	name: string;
	slug: string;
	isPublic: boolean;
}
export function ListProfileSourcesItemStoresFromJSON(json: any): ListProfileSourcesItemStores {
	return ListProfileSourcesItemStoresFromJSONTyped(json, false);
}
export function ListProfileSourcesItemStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileSourcesItemStores {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'slug': json['slug'],
		'isPublic': json['isPublic'],
	};
}
export function ListProfileSourcesItemStoresToJSON(value?: ListProfileSourcesItemStores | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'slug': value.slug,
		'isPublic': value.isPublic,
	};
}
