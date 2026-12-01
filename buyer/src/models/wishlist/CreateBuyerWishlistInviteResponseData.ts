export interface CreateBuyerWishlistInviteResponseData {
	token: string;
	url: string;
	expiresAt: string;
}
export function CreateBuyerWishlistInviteResponseDataFromJSON(json: any): CreateBuyerWishlistInviteResponseData {
	return CreateBuyerWishlistInviteResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerWishlistInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistInviteResponseData {
	if (json == null) return json;
	return {
		'token': json['token'],
		'url': json['url'],
		'expiresAt': json['expiresAt'],
	};
}
export function CreateBuyerWishlistInviteResponseDataToJSON(value?: CreateBuyerWishlistInviteResponseData | null): any {
	if (value == null) return value;
	return {
		'token': value.token,
		'url': value.url,
		'expiresAt': value.expiresAt,
	};
}
