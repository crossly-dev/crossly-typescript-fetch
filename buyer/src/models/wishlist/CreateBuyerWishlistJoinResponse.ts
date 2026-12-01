import { CreateBuyerWishlistJoinResponseData, CreateBuyerWishlistJoinResponseDataFromJSON, CreateBuyerWishlistJoinResponseDataToJSON } from './CreateBuyerWishlistJoinResponseData.ts';
export interface CreateBuyerWishlistJoinResponse {
	data: CreateBuyerWishlistJoinResponseData;
}
export function CreateBuyerWishlistJoinResponseFromJSON(json: any): CreateBuyerWishlistJoinResponse {
	return CreateBuyerWishlistJoinResponseFromJSONTyped(json, false);
}
export function CreateBuyerWishlistJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistJoinResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWishlistJoinResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWishlistJoinResponseToJSON(value?: CreateBuyerWishlistJoinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWishlistJoinResponseDataToJSON(value.data),
	};
}
