export interface UpdateLiveStreamLineupItem {
	platformListingId: string;
	position: number;
	slug?: string | null;
	title?: string | null;
	priceCents: number;
	imageUrl?: string | null;
	available: boolean;
	pinned: boolean;
	fromVault: boolean;
}
export function UpdateLiveStreamLineupItemFromJSON(json: any): UpdateLiveStreamLineupItem {
	return UpdateLiveStreamLineupItemFromJSONTyped(json, false);
}
export function UpdateLiveStreamLineupItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamLineupItem {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'position': json['position'],
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'available': json['available'],
		'pinned': json['pinned'],
		'fromVault': json['fromVault'],
	};
}
export function UpdateLiveStreamLineupItemToJSON(value?: UpdateLiveStreamLineupItem | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'position': value.position,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
		'available': value.available,
		'pinned': value.pinned,
		'fromVault': value.fromVault,
	};
}
