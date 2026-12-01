export interface CreateBuyerWishlistRequest {
	name: string;
}
export function CreateBuyerWishlistRequestFromJSON(json: any): CreateBuyerWishlistRequest {
	return CreateBuyerWishlistRequestFromJSONTyped(json, false);
}
export function CreateBuyerWishlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
	};
}
export function CreateBuyerWishlistRequestToJSON(value?: CreateBuyerWishlistRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
