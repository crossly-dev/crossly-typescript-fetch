export interface ListCompWatchlistRecentItem {
	id: string;
	platform: string;
	title: string;
	brand?: string | null;
	soldPrice: string;
	imageUrl?: string | null;
	listingUrl?: string | null;
	scrapedAt: string;
	soldAtApprox?: string | null;
}
export function ListCompWatchlistRecentItemFromJSON(json: any): ListCompWatchlistRecentItem {
	return ListCompWatchlistRecentItemFromJSONTyped(json, false);
}
export function ListCompWatchlistRecentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCompWatchlistRecentItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'title': json['title'],
		'brand': json['brand'] ?? undefined,
		'soldPrice': json['sold_price'],
		'imageUrl': json['image_url'] ?? undefined,
		'listingUrl': json['listing_url'] ?? undefined,
		'scrapedAt': json['scraped_at'],
		'soldAtApprox': json['sold_at_approx'] ?? undefined,
	};
}
export function ListCompWatchlistRecentItemToJSON(value?: ListCompWatchlistRecentItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'title': value.title,
		'brand': value.brand,
		'sold_price': value.soldPrice,
		'image_url': value.imageUrl,
		'listing_url': value.listingUrl,
		'scraped_at': value.scrapedAt,
		'sold_at_approx': value.soldAtApprox,
	};
}
