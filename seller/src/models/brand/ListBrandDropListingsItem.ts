export interface ListBrandDropListingsItem {
	platformListingId: string;
	listingId: string;
	title?: string | null;
	imageUrl?: string | null;
	priceCents?: number | null;
	status: string;
	/** The Crossly listing's slug (platform_listings.platform_listing_id): what the cart adds by. */
	slug?: string | null;
	/** Units the listing offers (null = untracked): a pre-book's reservable quantity. */
	quantity?: number | null;
}
export function ListBrandDropListingsItemFromJSON(json: any): ListBrandDropListingsItem {
	return ListBrandDropListingsItemFromJSONTyped(json, false);
}
export function ListBrandDropListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandDropListingsItem {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'status': json['status'],
		'slug': json['slug'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
	};
}
export function ListBrandDropListingsItemToJSON(value?: ListBrandDropListingsItem | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'listingId': value.listingId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'status': value.status,
		'slug': value.slug,
		'quantity': value.quantity,
	};
}
