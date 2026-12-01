import { ListLoyaltyRewardsItem, ListLoyaltyRewardsItemFromJSON, ListLoyaltyRewardsItemToJSON } from './ListLoyaltyRewardsItem.ts';
export interface UpdateLoyaltyRewardByRewardIdResponse {
	data: ListLoyaltyRewardsItem;
}
export function UpdateLoyaltyRewardByRewardIdResponseFromJSON(json: any): UpdateLoyaltyRewardByRewardIdResponse {
	return UpdateLoyaltyRewardByRewardIdResponseFromJSONTyped(json, false);
}
export function UpdateLoyaltyRewardByRewardIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyRewardByRewardIdResponse {
	if (json == null) return json;
	return {
		'data': ListLoyaltyRewardsItemFromJSON(json['data']),
	};
}
export function UpdateLoyaltyRewardByRewardIdResponseToJSON(value?: UpdateLoyaltyRewardByRewardIdResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListLoyaltyRewardsItemToJSON(value.data),
	};
}
