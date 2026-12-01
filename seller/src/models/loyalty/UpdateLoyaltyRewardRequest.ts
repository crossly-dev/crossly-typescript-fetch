export interface UpdateLoyaltyRewardRequest {
	rewards: Array<any>;
}
export function UpdateLoyaltyRewardRequestFromJSON(json: any): UpdateLoyaltyRewardRequest {
	return UpdateLoyaltyRewardRequestFromJSONTyped(json, false);
}
export function UpdateLoyaltyRewardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyRewardRequest {
	if (json == null) return json;
	return {
		'rewards': json['rewards'],
	};
}
export function UpdateLoyaltyRewardRequestToJSON(value?: UpdateLoyaltyRewardRequest | null): any {
	if (value == null) return value;
	return {
		'rewards': value.rewards,
	};
}
