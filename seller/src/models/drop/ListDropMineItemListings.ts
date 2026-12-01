export interface ListDropMineItemListings {
	listingId: string;
	slug: string;
	title: string;
	priceCents: number;
	imageUrl?: string | null;
}
export function ListDropMineItemListingsFromJSON(json: any): ListDropMineItemListings {
	return ListDropMineItemListingsFromJSONTyped(json, false);
}
export function ListDropMineItemListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDropMineItemListings {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListDropMineItemListingsToJSON(value?: ListDropMineItemListings | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
	};
}
