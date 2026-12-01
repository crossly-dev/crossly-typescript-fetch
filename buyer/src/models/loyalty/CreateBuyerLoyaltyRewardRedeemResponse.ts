import { CreateBuyerLoyaltyRewardRedeemResponseData, CreateBuyerLoyaltyRewardRedeemResponseDataFromJSON, CreateBuyerLoyaltyRewardRedeemResponseDataToJSON } from './CreateBuyerLoyaltyRewardRedeemResponseData.ts';
export interface CreateBuyerLoyaltyRewardRedeemResponse {
	data: CreateBuyerLoyaltyRewardRedeemResponseData;
}
export function CreateBuyerLoyaltyRewardRedeemResponseFromJSON(json: any): CreateBuyerLoyaltyRewardRedeemResponse {
	return CreateBuyerLoyaltyRewardRedeemResponseFromJSONTyped(json, false);
}
export function CreateBuyerLoyaltyRewardRedeemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLoyaltyRewardRedeemResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerLoyaltyRewardRedeemResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerLoyaltyRewardRedeemResponseToJSON(value?: CreateBuyerLoyaltyRewardRedeemResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerLoyaltyRewardRedeemResponseDataToJSON(value.data),
	};
}
