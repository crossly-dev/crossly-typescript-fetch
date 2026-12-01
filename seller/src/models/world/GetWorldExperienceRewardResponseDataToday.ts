export interface GetWorldExperienceRewardResponseDataToday {
	day: string;
	grants: number;
	grantedCents: number;
	players: number;
}
export function GetWorldExperienceRewardResponseDataTodayFromJSON(json: any): GetWorldExperienceRewardResponseDataToday {
	return GetWorldExperienceRewardResponseDataTodayFromJSONTyped(json, false);
}
export function GetWorldExperienceRewardResponseDataTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRewardResponseDataToday {
	if (json == null) return json;
	return {
		'day': json['day'],
		'grants': json['grants'],
		'grantedCents': json['grantedCents'],
		'players': json['players'],
	};
}
export function GetWorldExperienceRewardResponseDataTodayToJSON(value?: GetWorldExperienceRewardResponseDataToday | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'grants': value.grants,
		'grantedCents': value.grantedCents,
		'players': value.players,
	};
}
