import { CreateBuyerRentalIdentityStartResponseData, CreateBuyerRentalIdentityStartResponseDataFromJSON, CreateBuyerRentalIdentityStartResponseDataToJSON } from './CreateBuyerRentalIdentityStartResponseData.ts';
export interface CreateBuyerRentalIdentityStartResponse {
	data: CreateBuyerRentalIdentityStartResponseData;
}
export function CreateBuyerRentalIdentityStartResponseFromJSON(json: any): CreateBuyerRentalIdentityStartResponse {
	return CreateBuyerRentalIdentityStartResponseFromJSONTyped(json, false);
}
export function CreateBuyerRentalIdentityStartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalIdentityStartResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerRentalIdentityStartResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerRentalIdentityStartResponseToJSON(value?: CreateBuyerRentalIdentityStartResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerRentalIdentityStartResponseDataToJSON(value.data),
	};
}
