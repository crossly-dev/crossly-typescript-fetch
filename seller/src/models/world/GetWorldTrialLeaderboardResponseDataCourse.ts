export interface GetWorldTrialLeaderboardResponseDataCourse {
	id: string;
	name: string;
	parMs: number;
	rings: number;
	lengthM: number;
}
export function GetWorldTrialLeaderboardResponseDataCourseFromJSON(json: any): GetWorldTrialLeaderboardResponseDataCourse {
	return GetWorldTrialLeaderboardResponseDataCourseFromJSONTyped(json, false);
}
export function GetWorldTrialLeaderboardResponseDataCourseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialLeaderboardResponseDataCourse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'parMs': json['parMs'],
		'rings': json['rings'],
		'lengthM': json['lengthM'],
	};
}
export function GetWorldTrialLeaderboardResponseDataCourseToJSON(value?: GetWorldTrialLeaderboardResponseDataCourse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'parMs': value.parMs,
		'rings': value.rings,
		'lengthM': value.lengthM,
	};
}
