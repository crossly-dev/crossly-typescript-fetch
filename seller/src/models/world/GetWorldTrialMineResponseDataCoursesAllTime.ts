/** Your best ever on this course, and its place on the all-time board. */
export interface GetWorldTrialMineResponseDataCoursesAllTime {
	ms: number;
	rank: number;
	at: string;
}
export function GetWorldTrialMineResponseDataCoursesAllTimeFromJSON(json: any): GetWorldTrialMineResponseDataCoursesAllTime {
	return GetWorldTrialMineResponseDataCoursesAllTimeFromJSONTyped(json, false);
}
export function GetWorldTrialMineResponseDataCoursesAllTimeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponseDataCoursesAllTime {
	if (json == null) return json;
	return {
		'ms': json['ms'],
		'rank': json['rank'],
		'at': json['at'],
	};
}
export function GetWorldTrialMineResponseDataCoursesAllTimeToJSON(value?: GetWorldTrialMineResponseDataCoursesAllTime | null): any {
	if (value == null) return value;
	return {
		'ms': value.ms,
		'rank': value.rank,
		'at': value.at,
	};
}
