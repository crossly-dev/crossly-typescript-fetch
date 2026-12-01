export interface CreateBuyerActivityResponseDataMatchOffer {
	kind: CreateBuyerActivityResponseDataMatchOfferKindEnum;
	priceCents: number;
	/**
	 * Free-text on listings, an order-book grade ('DS') on asks. Never null on
	 * asks; frequently null on listings, which is itself informative.
	 */
	condition?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	url: string;
	/**
	 * The public slug, when this offer is a marketplace listing.
	 * 
	 * Present so Scout can buy it without parsing the URL it was given back.
	 * Null on an order-book ask, which is deliberate rather than an omission:
	 * an ask is a price in a book, not a thing with a checkout, and a Buy button
	 * on one would be a promise the market side cannot keep.
	 */
	slug?: string | null;
	/** How many the seller has. Caps the quantity stepper honestly. */
	available?: number | null;
}
export enum CreateBuyerActivityResponseDataMatchOfferKindEnum {
	Listing = 'listing',
	Ask = 'ask'
}
export function CreateBuyerActivityResponseDataMatchOfferFromJSON(json: any): CreateBuyerActivityResponseDataMatchOffer {
	return CreateBuyerActivityResponseDataMatchOfferFromJSONTyped(json, false);
}
export function CreateBuyerActivityResponseDataMatchOfferFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponseDataMatchOffer {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'priceCents': json['priceCents'],
		'condition': json['condition'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'url': json['url'],
		'slug': json['slug'] ?? undefined,
		'available': json['available'] ?? undefined,
	};
}
export function CreateBuyerActivityResponseDataMatchOfferToJSON(value?: CreateBuyerActivityResponseDataMatchOffer | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'priceCents': value.priceCents,
		'condition': value.condition,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'url': value.url,
		'slug': value.slug,
		'available': value.available,
	};
}
