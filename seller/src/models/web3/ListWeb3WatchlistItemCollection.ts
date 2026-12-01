export interface ListWeb3WatchlistItemCollection {
	name?: string | null;
	slug?: string | null;
}
export function ListWeb3WatchlistItemCollectionFromJSON(json: any): ListWeb3WatchlistItemCollection {
	return ListWeb3WatchlistItemCollectionFromJSONTyped(json, false);
}
export function ListWeb3WatchlistItemCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WatchlistItemCollection {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'slug': json['slug'] ?? undefined,
	};
}
export function ListWeb3WatchlistItemCollectionToJSON(value?: ListWeb3WatchlistItemCollection | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'slug': value.slug,
	};
}
