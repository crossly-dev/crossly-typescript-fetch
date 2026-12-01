import { CreateBuyerSellerClubJoinResponseData, CreateBuyerSellerClubJoinResponseDataFromJSON, CreateBuyerSellerClubJoinResponseDataToJSON } from './CreateBuyerSellerClubJoinResponseData.ts';
export interface CreateBuyerSellerClubJoinResponse {
	data: CreateBuyerSellerClubJoinResponseData;
}
export function CreateBuyerSellerClubJoinResponseFromJSON(json: any): CreateBuyerSellerClubJoinResponse {
	return CreateBuyerSellerClubJoinResponseFromJSONTyped(json, false);
}
export function CreateBuyerSellerClubJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerClubJoinResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerSellerClubJoinResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerSellerClubJoinResponseToJSON(value?: CreateBuyerSellerClubJoinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerSellerClubJoinResponseDataToJSON(value.data),
	};
}
