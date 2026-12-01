import { GetWorldTrialMineResponseDataCourses, GetWorldTrialMineResponseDataCoursesFromJSON, GetWorldTrialMineResponseDataCoursesToJSON } from './GetWorldTrialMineResponseDataCourses.ts';
export interface GetWorldTrialMineResponseData {
	week: string;
	courses: Array<GetWorldTrialMineResponseDataCourses>;
}
export function GetWorldTrialMineResponseDataFromJSON(json: any): GetWorldTrialMineResponseData {
	return GetWorldTrialMineResponseDataFromJSONTyped(json, false);
}
export function GetWorldTrialMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponseData {
	if (json == null) return json;
	return {
		'week': json['week'],
		'courses': ((json['courses'] as Array<any>).map(GetWorldTrialMineResponseDataCoursesFromJSON)),
	};
}
export function GetWorldTrialMineResponseDataToJSON(value?: GetWorldTrialMineResponseData | null): any {
	if (value == null) return value;
	return {
		'week': value.week,
		'courses': ((value.courses as Array<any>).map(GetWorldTrialMineResponseDataCoursesToJSON)),
	};
}
