export interface CreateBuyerWishlistJoinResponseData {
	wishlistId: string;
}
export function CreateBuyerWishlistJoinResponseDataFromJSON(json: any): CreateBuyerWishlistJoinResponseData {
	return CreateBuyerWishlistJoinResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerWishlistJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistJoinResponseData {
	if (json == null) return json;
	return {
		'wishlistId': json['wishlistId'],
	};
}
export function CreateBuyerWishlistJoinResponseDataToJSON(value?: CreateBuyerWishlistJoinResponseData | null): any {
	if (value == null) return value;
	return {
		'wishlistId': value.wishlistId,
	};
}
