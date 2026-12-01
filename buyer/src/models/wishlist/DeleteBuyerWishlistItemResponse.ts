import { DeleteBuyerWishlistItemResponseData, DeleteBuyerWishlistItemResponseDataFromJSON, DeleteBuyerWishlistItemResponseDataToJSON } from './DeleteBuyerWishlistItemResponseData.ts';
export interface DeleteBuyerWishlistItemResponse {
	data: DeleteBuyerWishlistItemResponseData;
}
export function DeleteBuyerWishlistItemResponseFromJSON(json: any): DeleteBuyerWishlistItemResponse {
	return DeleteBuyerWishlistItemResponseFromJSONTyped(json, false);
}
export function DeleteBuyerWishlistItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWishlistItemResponse {
	if (json == null) return json;
	return {
		'data': DeleteBuyerWishlistItemResponseDataFromJSON(json['data']),
	};
}
export function DeleteBuyerWishlistItemResponseToJSON(value?: DeleteBuyerWishlistItemResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteBuyerWishlistItemResponseDataToJSON(value.data),
	};
}
