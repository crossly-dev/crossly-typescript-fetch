export interface CreateBuyerWishlistResponseData {
	id: string;
	name: string;
}
export function CreateBuyerWishlistResponseDataFromJSON(json: any): CreateBuyerWishlistResponseData {
	return CreateBuyerWishlistResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerWishlistResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
	};
}
export function CreateBuyerWishlistResponseDataToJSON(value?: CreateBuyerWishlistResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
	};
}
