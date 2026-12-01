import { CreateBuyerWishlistShareResponseData, CreateBuyerWishlistShareResponseDataFromJSON, CreateBuyerWishlistShareResponseDataToJSON } from './CreateBuyerWishlistShareResponseData.ts';
export interface CreateBuyerWishlistShareResponse {
	data: CreateBuyerWishlistShareResponseData;
}
export function CreateBuyerWishlistShareResponseFromJSON(json: any): CreateBuyerWishlistShareResponse {
	return CreateBuyerWishlistShareResponseFromJSONTyped(json, false);
}
export function CreateBuyerWishlistShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistShareResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWishlistShareResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWishlistShareResponseToJSON(value?: CreateBuyerWishlistShareResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWishlistShareResponseDataToJSON(value.data),
	};
}
