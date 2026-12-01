import { CreateBuyerFollowingSellerSeenResponseData, CreateBuyerFollowingSellerSeenResponseDataFromJSON, CreateBuyerFollowingSellerSeenResponseDataToJSON } from './CreateBuyerFollowingSellerSeenResponseData.ts';
export interface CreateBuyerFollowingSellerSeenResponse {
	data: CreateBuyerFollowingSellerSeenResponseData;
}
export function CreateBuyerFollowingSellerSeenResponseFromJSON(json: any): CreateBuyerFollowingSellerSeenResponse {
	return CreateBuyerFollowingSellerSeenResponseFromJSONTyped(json, false);
}
export function CreateBuyerFollowingSellerSeenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFollowingSellerSeenResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerFollowingSellerSeenResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerFollowingSellerSeenResponseToJSON(value?: CreateBuyerFollowingSellerSeenResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerFollowingSellerSeenResponseDataToJSON(value.data),
	};
}
