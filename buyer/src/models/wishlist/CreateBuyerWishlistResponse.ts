import { CreateBuyerWishlistResponseData, CreateBuyerWishlistResponseDataFromJSON, CreateBuyerWishlistResponseDataToJSON } from './CreateBuyerWishlistResponseData.ts';
export interface CreateBuyerWishlistResponse {
	data: CreateBuyerWishlistResponseData;
}
export function CreateBuyerWishlistResponseFromJSON(json: any): CreateBuyerWishlistResponse {
	return CreateBuyerWishlistResponseFromJSONTyped(json, false);
}
export function CreateBuyerWishlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWishlistResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWishlistResponseToJSON(value?: CreateBuyerWishlistResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWishlistResponseDataToJSON(value.data),
	};
}
