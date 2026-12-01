export interface UpdateWorldExperienceRewardPoolRequest {
	dailyCapCents?: number;
	playerDailyCents?: number;
	playerDailyGrants?: number;
}
export function UpdateWorldExperienceRewardPoolRequestFromJSON(json: any): UpdateWorldExperienceRewardPoolRequest {
	return UpdateWorldExperienceRewardPoolRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceRewardPoolRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceRewardPoolRequest {
	if (json == null) return json;
	return {
		'dailyCapCents': json['dailyCapCents'] ?? undefined,
		'playerDailyCents': json['playerDailyCents'] ?? undefined,
		'playerDailyGrants': json['playerDailyGrants'] ?? undefined,
	};
}
export function UpdateWorldExperienceRewardPoolRequestToJSON(value?: UpdateWorldExperienceRewardPoolRequest | null): any {
	if (value == null) return value;
	return {
		'dailyCapCents': value.dailyCapCents,
		'playerDailyCents': value.playerDailyCents,
		'playerDailyGrants': value.playerDailyGrants,
	};
}
