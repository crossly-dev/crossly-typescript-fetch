/**
 * Top eBay match (or null when eBay returned zero). Drives the
 * synthesize step's title/brand/price seed.
 */
export interface CreateMagicScanResponseEbayMatch {
	itemId: string;
	legacyItemId?: string | null;
	title: string;
	brand?: string | null;
	/** Integer cents. */
	priceCents?: number | null;
	currency?: string | null;
	condition?: string | null;
	/** The category the marketplace filed the match under (id + path), when the provider returns it. */
	categoryId?: string | null;
	categoryPath?: string | null;
	itemUrl: string;
	thumbnailUrl?: string | null;
	/** Item specifics, when the provider returns them. Always read defensively. */
	aspects?: { [key: string]: any; } | null;
}
export function CreateMagicScanResponseEbayMatchFromJSON(json: any): CreateMagicScanResponseEbayMatch {
	return CreateMagicScanResponseEbayMatchFromJSONTyped(json, false);
}
export function CreateMagicScanResponseEbayMatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseEbayMatch {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'legacyItemId': json['legacyItemId'] ?? undefined,
		'title': json['title'],
		'brand': json['brand'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'categoryId': json['categoryId'] ?? undefined,
		'categoryPath': json['categoryPath'] ?? undefined,
		'itemUrl': json['itemUrl'],
		'thumbnailUrl': json['thumbnailUrl'] ?? undefined,
		'aspects': json['aspects'] ?? undefined,
	};
}
export function CreateMagicScanResponseEbayMatchToJSON(value?: CreateMagicScanResponseEbayMatch | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'legacyItemId': value.legacyItemId,
		'title': value.title,
		'brand': value.brand,
		'priceCents': value.priceCents,
		'currency': value.currency,
		'condition': value.condition,
		'categoryId': value.categoryId,
		'categoryPath': value.categoryPath,
		'itemUrl': value.itemUrl,
		'thumbnailUrl': value.thumbnailUrl,
		'aspects': value.aspects,
	};
}
