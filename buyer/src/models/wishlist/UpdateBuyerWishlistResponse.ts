import { UpdateBuyerWishlistResponseData, UpdateBuyerWishlistResponseDataFromJSON, UpdateBuyerWishlistResponseDataToJSON } from './UpdateBuyerWishlistResponseData.ts';
export interface UpdateBuyerWishlistResponse {
	data: UpdateBuyerWishlistResponseData;
}
export function UpdateBuyerWishlistResponseFromJSON(json: any): UpdateBuyerWishlistResponse {
	return UpdateBuyerWishlistResponseFromJSONTyped(json, false);
}
export function UpdateBuyerWishlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWishlistResponse {
	if (json == null) return json;
	return {
		'data': UpdateBuyerWishlistResponseDataFromJSON(json['data']),
	};
}
export function UpdateBuyerWishlistResponseToJSON(value?: UpdateBuyerWishlistResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBuyerWishlistResponseDataToJSON(value.data),
	};
}
