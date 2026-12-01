import { exists } from '../../runtime.ts';
import { GetWorldTrialLeaderboardResponseDataCourse, GetWorldTrialLeaderboardResponseDataCourseFromJSON, GetWorldTrialLeaderboardResponseDataCourseToJSON } from './GetWorldTrialLeaderboardResponseDataCourse.ts';
import { GetWorldTrialMineResponseDataCoursesAllTime, GetWorldTrialMineResponseDataCoursesAllTimeFromJSON, GetWorldTrialMineResponseDataCoursesAllTimeToJSON } from './GetWorldTrialMineResponseDataCoursesAllTime.ts';
import { GetWorldTrialMineResponseDataCoursesWeek, GetWorldTrialMineResponseDataCoursesWeekFromJSON, GetWorldTrialMineResponseDataCoursesWeekToJSON } from './GetWorldTrialMineResponseDataCoursesWeek.ts';
export interface GetWorldTrialMineResponseDataCourses {
	course: GetWorldTrialLeaderboardResponseDataCourse;
	week?: GetWorldTrialMineResponseDataCoursesWeek | null;
	allTime?: GetWorldTrialMineResponseDataCoursesAllTime | null;
}
export function GetWorldTrialMineResponseDataCoursesFromJSON(json: any): GetWorldTrialMineResponseDataCourses {
	return GetWorldTrialMineResponseDataCoursesFromJSONTyped(json, false);
}
export function GetWorldTrialMineResponseDataCoursesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponseDataCourses {
	if (json == null) return json;
	return {
		'course': GetWorldTrialLeaderboardResponseDataCourseFromJSON(json['course']),
		'week': !exists(json, 'week') ? undefined : GetWorldTrialMineResponseDataCoursesWeekFromJSON(json['week']),
		'allTime': !exists(json, 'allTime') ? undefined : GetWorldTrialMineResponseDataCoursesAllTimeFromJSON(json['allTime']),
	};
}
export function GetWorldTrialMineResponseDataCoursesToJSON(value?: GetWorldTrialMineResponseDataCourses | null): any {
	if (value == null) return value;
	return {
		'course': GetWorldTrialLeaderboardResponseDataCourseToJSON(value.course),
		'week': GetWorldTrialMineResponseDataCoursesWeekToJSON(value.week),
		'allTime': GetWorldTrialMineResponseDataCoursesAllTimeToJSON(value.allTime),
	};
}
