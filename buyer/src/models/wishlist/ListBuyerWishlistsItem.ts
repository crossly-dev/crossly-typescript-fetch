export interface ListBuyerWishlistsItem {
	id: string;
	name: string;
	createdAt: Date;
}
export function ListBuyerWishlistsItemFromJSON(json: any): ListBuyerWishlistsItem {
	return ListBuyerWishlistsItemFromJSONTyped(json, false);
}
export function ListBuyerWishlistsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWishlistsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListBuyerWishlistsItemToJSON(value?: ListBuyerWishlistsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
	};
}
