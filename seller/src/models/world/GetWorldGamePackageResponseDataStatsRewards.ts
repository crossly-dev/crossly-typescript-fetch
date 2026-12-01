export interface GetWorldGamePackageResponseDataStatsRewards {
	rewardId: string;
	granted: number;
}
export function GetWorldGamePackageResponseDataStatsRewardsFromJSON(json: any): GetWorldGamePackageResponseDataStatsRewards {
	return GetWorldGamePackageResponseDataStatsRewardsFromJSONTyped(json, false);
}
export function GetWorldGamePackageResponseDataStatsRewardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageResponseDataStatsRewards {
	if (json == null) return json;
	return {
		'rewardId': json['rewardId'],
		'granted': json['granted'],
	};
}
export function GetWorldGamePackageResponseDataStatsRewardsToJSON(value?: GetWorldGamePackageResponseDataStatsRewards | null): any {
	if (value == null) return value;
	return {
		'rewardId': value.rewardId,
		'granted': value.granted,
	};
}
