export interface ListBuyerCartItem {
	available: boolean;
	id: string;
	platformListingId: string;
	quantity: number;
	unitPriceCents: number;
	listingVariantId?: string | null;
	slug?: string | null;
	title?: string | null;
	listingStatus?: string | null;
}
export function ListBuyerCartItemFromJSON(json: any): ListBuyerCartItem {
	return ListBuyerCartItemFromJSONTyped(json, false);
}
export function ListBuyerCartItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCartItem {
	if (json == null) return json;
	return {
		'available': json['available'],
		'id': json['id'],
		'platformListingId': json['platformListingId'],
		'quantity': json['quantity'],
		'unitPriceCents': json['unitPriceCents'],
		'listingVariantId': json['listingVariantId'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'listingStatus': json['listingStatus'] ?? undefined,
	};
}
export function ListBuyerCartItemToJSON(value?: ListBuyerCartItem | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'id': value.id,
		'platformListingId': value.platformListingId,
		'quantity': value.quantity,
		'unitPriceCents': value.unitPriceCents,
		'listingVariantId': value.listingVariantId,
		'slug': value.slug,
		'title': value.title,
		'listingStatus': value.listingStatus,
	};
}
