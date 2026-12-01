import { GetWorldJobResponseDataAppraisals, GetWorldJobResponseDataAppraisalsFromJSON, GetWorldJobResponseDataAppraisalsToJSON } from './GetWorldJobResponseDataAppraisals.ts';
import { GetWorldJobResponseDataMineShifts, GetWorldJobResponseDataMineShiftsFromJSON, GetWorldJobResponseDataMineShiftsToJSON } from './GetWorldJobResponseDataMineShifts.ts';
export interface GetWorldJobResponseDataMine {
	shifts: Array<GetWorldJobResponseDataMineShifts>;
	appraisals: Array<GetWorldJobResponseDataAppraisals>;
}
export function GetWorldJobResponseDataMineFromJSON(json: any): GetWorldJobResponseDataMine {
	return GetWorldJobResponseDataMineFromJSONTyped(json, false);
}
export function GetWorldJobResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldJobResponseDataMine {
	if (json == null) return json;
	return {
		'shifts': ((json['shifts'] as Array<any>).map(GetWorldJobResponseDataMineShiftsFromJSON)),
		'appraisals': ((json['appraisals'] as Array<any>).map(GetWorldJobResponseDataAppraisalsFromJSON)),
	};
}
export function GetWorldJobResponseDataMineToJSON(value?: GetWorldJobResponseDataMine | null): any {
	if (value == null) return value;
	return {
		'shifts': ((value.shifts as Array<any>).map(GetWorldJobResponseDataMineShiftsToJSON)),
		'appraisals': ((value.appraisals as Array<any>).map(GetWorldJobResponseDataAppraisalsToJSON)),
	};
}
