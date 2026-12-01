import { GetBuyerLoyaltyRewardResponseData, GetBuyerLoyaltyRewardResponseDataFromJSON, GetBuyerLoyaltyRewardResponseDataToJSON } from './GetBuyerLoyaltyRewardResponseData.ts';
export interface GetBuyerLoyaltyRewardResponse {
	data: GetBuyerLoyaltyRewardResponseData;
}
export function GetBuyerLoyaltyRewardResponseFromJSON(json: any): GetBuyerLoyaltyRewardResponse {
	return GetBuyerLoyaltyRewardResponseFromJSONTyped(json, false);
}
export function GetBuyerLoyaltyRewardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLoyaltyRewardResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerLoyaltyRewardResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerLoyaltyRewardResponseToJSON(value?: GetBuyerLoyaltyRewardResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerLoyaltyRewardResponseDataToJSON(value.data),
	};
}
