import { CreateBuyerWishlistInviteResponseData, CreateBuyerWishlistInviteResponseDataFromJSON, CreateBuyerWishlistInviteResponseDataToJSON } from './CreateBuyerWishlistInviteResponseData.ts';
export interface CreateBuyerWishlistInviteResponse {
	data: CreateBuyerWishlistInviteResponseData;
}
export function CreateBuyerWishlistInviteResponseFromJSON(json: any): CreateBuyerWishlistInviteResponse {
	return CreateBuyerWishlistInviteResponseFromJSONTyped(json, false);
}
export function CreateBuyerWishlistInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWishlistInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWishlistInviteResponseToJSON(value?: CreateBuyerWishlistInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWishlistInviteResponseDataToJSON(value.data),
	};
}
