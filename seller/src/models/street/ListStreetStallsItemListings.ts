export interface ListStreetStallsItemListings {
	listingId: string;
	slug: string;
	title: string;
	priceCents: number;
	imageUrl?: string | null;
	model: string;
}
export function ListStreetStallsItemListingsFromJSON(json: any): ListStreetStallsItemListings {
	return ListStreetStallsItemListingsFromJSONTyped(json, false);
}
export function ListStreetStallsItemListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetStallsItemListings {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'model': json['model'],
	};
}
export function ListStreetStallsItemListingsToJSON(value?: ListStreetStallsItemListings | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
		'model': value.model,
	};
}
