export interface ListBuyerStoreListingsItem {
	id: string;
	slug: string;
	title: string;
	priceCents: number;
	compareAtCents?: number | null;
	currency: string;
	imageUrl?: string | null;
	href: string;
	badges?: Array<string> | null;
	rentable?: boolean | null;
}
export function ListBuyerStoreListingsItemFromJSON(json: any): ListBuyerStoreListingsItem {
	return ListBuyerStoreListingsItemFromJSONTyped(json, false);
}
export function ListBuyerStoreListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerStoreListingsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'compareAtCents': json['compareAtCents'] ?? undefined,
		'currency': json['currency'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'href': json['href'],
		'badges': json['badges'] ?? undefined,
		'rentable': json['rentable'] ?? undefined,
	};
}
export function ListBuyerStoreListingsItemToJSON(value?: ListBuyerStoreListingsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'compareAtCents': value.compareAtCents,
		'currency': value.currency,
		'imageUrl': value.imageUrl,
		'href': value.href,
		'badges': value.badges,
		'rentable': value.rentable,
	};
}
