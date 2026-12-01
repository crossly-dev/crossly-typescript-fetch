export interface ListBuyerLiveStreamLineupItem {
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
export function ListBuyerLiveStreamLineupItemFromJSON(json: any): ListBuyerLiveStreamLineupItem {
	return ListBuyerLiveStreamLineupItemFromJSONTyped(json, false);
}
export function ListBuyerLiveStreamLineupItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveStreamLineupItem {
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
export function ListBuyerLiveStreamLineupItemToJSON(value?: ListBuyerLiveStreamLineupItem | null): any {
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
