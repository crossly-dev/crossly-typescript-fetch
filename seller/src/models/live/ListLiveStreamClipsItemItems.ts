export interface ListLiveStreamClipsItemItems {
	platformListingId: string;
	slug?: string | null;
	title?: string | null;
	imageUrl?: string | null;
}
export function ListLiveStreamClipsItemItemsFromJSON(json: any): ListLiveStreamClipsItemItems {
	return ListLiveStreamClipsItemItemsFromJSONTyped(json, false);
}
export function ListLiveStreamClipsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamClipsItemItems {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListLiveStreamClipsItemItemsToJSON(value?: ListLiveStreamClipsItemItems | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
	};
}
