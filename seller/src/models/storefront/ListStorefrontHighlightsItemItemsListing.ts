/** The tie-in, resolved (null when `listingId` is null or the listing is no longer live). */
export interface ListStorefrontHighlightsItemItemsListing {
	id: string;
	slug: string;
	title: string;
	priceCents: number;
	image?: string | null;
}
export function ListStorefrontHighlightsItemItemsListingFromJSON(json: any): ListStorefrontHighlightsItemItemsListing {
	return ListStorefrontHighlightsItemItemsListingFromJSONTyped(json, false);
}
export function ListStorefrontHighlightsItemItemsListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontHighlightsItemItemsListing {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'image': json['image'] ?? undefined,
	};
}
export function ListStorefrontHighlightsItemItemsListingToJSON(value?: ListStorefrontHighlightsItemItemsListing | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'image': value.image,
	};
}
