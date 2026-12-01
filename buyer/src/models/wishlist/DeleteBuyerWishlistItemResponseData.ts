export interface DeleteBuyerWishlistItemResponseData {
	ok: boolean;
	removed: number;
}
export function DeleteBuyerWishlistItemResponseDataFromJSON(json: any): DeleteBuyerWishlistItemResponseData {
	return DeleteBuyerWishlistItemResponseDataFromJSONTyped(json, false);
}
export function DeleteBuyerWishlistItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWishlistItemResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'removed': json['removed'],
	};
}
export function DeleteBuyerWishlistItemResponseDataToJSON(value?: DeleteBuyerWishlistItemResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'removed': value.removed,
	};
}
