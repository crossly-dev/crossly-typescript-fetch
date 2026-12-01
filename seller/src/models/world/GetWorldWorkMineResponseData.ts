import { GetWorldWorkMineResponseDataApplications, GetWorldWorkMineResponseDataApplicationsFromJSON, GetWorldWorkMineResponseDataApplicationsToJSON } from './GetWorldWorkMineResponseDataApplications.ts';
import { GetWorldWorkMineResponseDataOpenJobs, GetWorldWorkMineResponseDataOpenJobsFromJSON, GetWorldWorkMineResponseDataOpenJobsToJSON } from './GetWorldWorkMineResponseDataOpenJobs.ts';
import { GetWorldWorkMineResponseDataShifts, GetWorldWorkMineResponseDataShiftsFromJSON, GetWorldWorkMineResponseDataShiftsToJSON } from './GetWorldWorkMineResponseDataShifts.ts';
export interface GetWorldWorkMineResponseData {
	shifts: Array<GetWorldWorkMineResponseDataShifts>;
	applications: Array<GetWorldWorkMineResponseDataApplications>;
	openJobs: Array<GetWorldWorkMineResponseDataOpenJobs>;
}
export function GetWorldWorkMineResponseDataFromJSON(json: any): GetWorldWorkMineResponseData {
	return GetWorldWorkMineResponseDataFromJSONTyped(json, false);
}
export function GetWorldWorkMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseData {
	if (json == null) return json;
	return {
		'shifts': ((json['shifts'] as Array<any>).map(GetWorldWorkMineResponseDataShiftsFromJSON)),
		'applications': ((json['applications'] as Array<any>).map(GetWorldWorkMineResponseDataApplicationsFromJSON)),
		'openJobs': ((json['openJobs'] as Array<any>).map(GetWorldWorkMineResponseDataOpenJobsFromJSON)),
	};
}
export function GetWorldWorkMineResponseDataToJSON(value?: GetWorldWorkMineResponseData | null): any {
	if (value == null) return value;
	return {
		'shifts': ((value.shifts as Array<any>).map(GetWorldWorkMineResponseDataShiftsToJSON)),
		'applications': ((value.applications as Array<any>).map(GetWorldWorkMineResponseDataApplicationsToJSON)),
		'openJobs': ((value.openJobs as Array<any>).map(GetWorldWorkMineResponseDataOpenJobsToJSON)),
	};
}
