export interface GetAnalyticTodayResponseStreak {
	current: number;
	longest: number;
	lastActiveDate?: string | null;
}
export function GetAnalyticTodayResponseStreakFromJSON(json: any): GetAnalyticTodayResponseStreak {
	return GetAnalyticTodayResponseStreakFromJSONTyped(json, false);
}
export function GetAnalyticTodayResponseStreakFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticTodayResponseStreak {
	if (json == null) return json;
	return {
		'current': json['current'],
		'longest': json['longest'],
		'lastActiveDate': json['lastActiveDate'] ?? undefined,
	};
}
export function GetAnalyticTodayResponseStreakToJSON(value?: GetAnalyticTodayResponseStreak | null): any {
	if (value == null) return value;
	return {
		'current': value.current,
		'longest': value.longest,
		'lastActiveDate': value.lastActiveDate,
	};
}
