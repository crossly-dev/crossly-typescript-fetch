export interface ListStallListingSearchItem {
	listingId: string;
	slug: string;
	title: string;
	priceCents: number;
	imageUrl?: string | null;
	category?: string | null;
	/** False when the street only takes some categories and this is not one of them. */
	allowed: boolean;
}
export function ListStallListingSearchItemFromJSON(json: any): ListStallListingSearchItem {
	return ListStallListingSearchItemFromJSONTyped(json, false);
}
export function ListStallListingSearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallListingSearchItem {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'category': json['category'] ?? undefined,
		'allowed': json['allowed'],
	};
}
export function ListStallListingSearchItemToJSON(value?: ListStallListingSearchItem | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
		'category': value.category,
		'allowed': value.allowed,
	};
}
