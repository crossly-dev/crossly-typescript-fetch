export interface GetBuyerWholesaleDropResponseDataListings {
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
export function GetBuyerWholesaleDropResponseDataListingsFromJSON(json: any): GetBuyerWholesaleDropResponseDataListings {
	return GetBuyerWholesaleDropResponseDataListingsFromJSONTyped(json, false);
}
export function GetBuyerWholesaleDropResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleDropResponseDataListings {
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
export function GetBuyerWholesaleDropResponseDataListingsToJSON(value?: GetBuyerWholesaleDropResponseDataListings | null): any {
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
