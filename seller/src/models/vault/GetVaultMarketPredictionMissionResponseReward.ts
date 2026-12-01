export interface GetVaultMarketPredictionMissionResponseReward {
	pin: string;
	quest: string;
	note: string;
}
export function GetVaultMarketPredictionMissionResponseRewardFromJSON(json: any): GetVaultMarketPredictionMissionResponseReward {
	return GetVaultMarketPredictionMissionResponseRewardFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMissionResponseRewardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMissionResponseReward {
	if (json == null) return json;
	return {
		'pin': json['pin'],
		'quest': json['quest'],
		'note': json['note'],
	};
}
export function GetVaultMarketPredictionMissionResponseRewardToJSON(value?: GetVaultMarketPredictionMissionResponseReward | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
		'quest': value.quest,
		'note': value.note,
	};
}
