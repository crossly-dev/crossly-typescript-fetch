export interface ListWorldShopListingsItem {
	/** Crossly shop slug — what `ListingId` holds in the place. */
	id: string;
	title: string;
	/** Display price ("$48.00"). */
	price: string;
	priceCents?: number | null;
	currency: string;
	imageUrl?: string | null;
}
export function ListWorldShopListingsItemFromJSON(json: any): ListWorldShopListingsItem {
	return ListWorldShopListingsItemFromJSONTyped(json, false);
}
export function ListWorldShopListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldShopListingsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'price': json['price'],
		'priceCents': json['priceCents'] ?? undefined,
		'currency': json['currency'],
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListWorldShopListingsItemToJSON(value?: ListWorldShopListingsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'price': value.price,
		'priceCents': value.priceCents,
		'currency': value.currency,
		'imageUrl': value.imageUrl,
	};
}
