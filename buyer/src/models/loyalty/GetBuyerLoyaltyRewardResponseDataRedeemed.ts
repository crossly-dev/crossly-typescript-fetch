export interface GetBuyerLoyaltyRewardResponseDataRedeemed {
	grantId: string;
}
export function GetBuyerLoyaltyRewardResponseDataRedeemedFromJSON(json: any): GetBuyerLoyaltyRewardResponseDataRedeemed {
	return GetBuyerLoyaltyRewardResponseDataRedeemedFromJSONTyped(json, false);
}
export function GetBuyerLoyaltyRewardResponseDataRedeemedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLoyaltyRewardResponseDataRedeemed {
	if (json == null) return json;
	return {
		'grantId': json['grantId'],
	};
}
export function GetBuyerLoyaltyRewardResponseDataRedeemedToJSON(value?: GetBuyerLoyaltyRewardResponseDataRedeemed | null): any {
	if (value == null) return value;
	return {
		'grantId': value.grantId,
	};
}
