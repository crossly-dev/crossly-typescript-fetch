export interface CreateBuyerFollowingSellerSeenResponseData {
	ok: boolean;
	updated: number;
}
export function CreateBuyerFollowingSellerSeenResponseDataFromJSON(json: any): CreateBuyerFollowingSellerSeenResponseData {
	return CreateBuyerFollowingSellerSeenResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerFollowingSellerSeenResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFollowingSellerSeenResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'updated': json['updated'],
	};
}
export function CreateBuyerFollowingSellerSeenResponseDataToJSON(value?: CreateBuyerFollowingSellerSeenResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'updated': value.updated,
	};
}
