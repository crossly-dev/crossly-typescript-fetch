export interface ListBuyerCatalogSearchItem {
	slug: string;
	title: string;
	priceCents: number;
	/** MSRP above the ask, or null. Never fabricated from a stale value. */
	compareAtCents?: number | null;
	currency: string;
	condition?: string | null;
	brand?: string | null;
	categoryMain?: string | null;
	categorySub?: string | null;
	thumbnail?: string | null;
	images: Array<string>;
	sellerUsername?: string | null;
	sellerDisplayName?: string | null;
	/** Units a buyer can actually take right now. Reserved units are excluded. */
	quantityAvailable: number;
	listedAt?: string | null;
	/** Canonical buyer-facing URL, so a client never has to build one. */
	url: string;
	/** The listing's media include AI-generated images/video (or the seller declared it). */
	aiMedia: boolean;
	/** The AI tag is there only because Crossly's detector flagged an image (0507). */
	aiMediaDetected: boolean;
}
export function ListBuyerCatalogSearchItemFromJSON(json: any): ListBuyerCatalogSearchItem {
	return ListBuyerCatalogSearchItemFromJSONTyped(json, false);
}
export function ListBuyerCatalogSearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogSearchItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'compareAtCents': json['compareAtCents'] ?? undefined,
		'currency': json['currency'],
		'condition': json['condition'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'categoryMain': json['categoryMain'] ?? undefined,
		'categorySub': json['categorySub'] ?? undefined,
		'thumbnail': json['thumbnail'] ?? undefined,
		'images': json['images'],
		'sellerUsername': json['sellerUsername'] ?? undefined,
		'sellerDisplayName': json['sellerDisplayName'] ?? undefined,
		'quantityAvailable': json['quantityAvailable'],
		'listedAt': json['listedAt'] ?? undefined,
		'url': json['url'],
		'aiMedia': json['aiMedia'],
		'aiMediaDetected': json['aiMediaDetected'],
	};
}
export function ListBuyerCatalogSearchItemToJSON(value?: ListBuyerCatalogSearchItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'compareAtCents': value.compareAtCents,
		'currency': value.currency,
		'condition': value.condition,
		'brand': value.brand,
		'categoryMain': value.categoryMain,
		'categorySub': value.categorySub,
		'thumbnail': value.thumbnail,
		'images': value.images,
		'sellerUsername': value.sellerUsername,
		'sellerDisplayName': value.sellerDisplayName,
		'quantityAvailable': value.quantityAvailable,
		'listedAt': value.listedAt,
		'url': value.url,
		'aiMedia': value.aiMedia,
		'aiMediaDetected': value.aiMediaDetected,
	};
}
