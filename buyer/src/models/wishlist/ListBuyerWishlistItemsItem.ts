export interface ListBuyerWishlistItemsItem {
	id: string;
	platformListingId: string;
	addedAt: Date;
	slug?: string | null;
	title?: string | null;
}
export function ListBuyerWishlistItemsItemFromJSON(json: any): ListBuyerWishlistItemsItem {
	return ListBuyerWishlistItemsItemFromJSONTyped(json, false);
}
export function ListBuyerWishlistItemsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWishlistItemsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platformListingId': json['platformListingId'],
		'addedAt': (new Date(json['addedAt'])),
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
	};
}
export function ListBuyerWishlistItemsItemToJSON(value?: ListBuyerWishlistItemsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platformListingId': value.platformListingId,
		'addedAt': (value.addedAt.toISOString()),
		'slug': value.slug,
		'title': value.title,
	};
}
