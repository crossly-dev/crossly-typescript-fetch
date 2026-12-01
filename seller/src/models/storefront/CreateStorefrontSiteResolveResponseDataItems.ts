export interface CreateStorefrontSiteResolveResponseDataItems {
	/** platform_listings.id (what manual sources and `/site/:slug/products/:id` carry). */
	id: string;
	/** The public listing slug (platform_listing_id): the Crossly product page is `/shop/:slug`. */
	slug: string;
	title: string;
	priceCents: number;
	compareAtCents?: number | null;
	currency: string;
	imageUrl?: string | null;
	/** Second photo, for the hover-swap card. */
	imageUrl2?: string | null;
	condition?: string | null;
	brand?: string | null;
	size?: string | null;
	tags: Array<string>;
	quantity: number;
	/** Crossly listing page (the profile) or the site's own product page (`/site/:slug/products/:id`). */
	href: string;
	createdAt: string;
	/** Program badges (group buy, rent, members, deal…): ./filters.ts PROGRAM_SECTION_LABELS. */
	badges?: Array<string> | null;
}
export function CreateStorefrontSiteResolveResponseDataItemsFromJSON(json: any): CreateStorefrontSiteResolveResponseDataItems {
	return CreateStorefrontSiteResolveResponseDataItemsFromJSONTyped(json, false);
}
export function CreateStorefrontSiteResolveResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteResolveResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'compareAtCents': json['compareAtCents'] ?? undefined,
		'currency': json['currency'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'imageUrl2': json['imageUrl2'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'size': json['size'] ?? undefined,
		'tags': json['tags'],
		'quantity': json['quantity'],
		'href': json['href'],
		'createdAt': json['createdAt'],
		'badges': json['badges'] ?? undefined,
	};
}
export function CreateStorefrontSiteResolveResponseDataItemsToJSON(value?: CreateStorefrontSiteResolveResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'compareAtCents': value.compareAtCents,
		'currency': value.currency,
		'imageUrl': value.imageUrl,
		'imageUrl2': value.imageUrl2,
		'condition': value.condition,
		'brand': value.brand,
		'size': value.size,
		'tags': value.tags,
		'quantity': value.quantity,
		'href': value.href,
		'createdAt': value.createdAt,
		'badges': value.badges,
	};
}
