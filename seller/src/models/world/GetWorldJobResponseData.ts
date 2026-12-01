import { GetWorldJobResponseDataAppraisals, GetWorldJobResponseDataAppraisalsFromJSON, GetWorldJobResponseDataAppraisalsToJSON } from './GetWorldJobResponseDataAppraisals.ts';
import { GetWorldJobResponseDataMine, GetWorldJobResponseDataMineFromJSON, GetWorldJobResponseDataMineToJSON } from './GetWorldJobResponseDataMine.ts';
import { ListJobShiftsItem, ListJobShiftsItemFromJSON, ListJobShiftsItemToJSON } from '../common/ListJobShiftsItem.ts';
export interface GetWorldJobResponseData {
	shifts: Array<ListJobShiftsItem>;
	appraisals: Array<GetWorldJobResponseDataAppraisals>;
	mine: GetWorldJobResponseDataMine;
	payOn: boolean;
	payNote?: string | null;
}
export function GetWorldJobResponseDataFromJSON(json: any): GetWorldJobResponseData {
	return GetWorldJobResponseDataFromJSONTyped(json, false);
}
export function GetWorldJobResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldJobResponseData {
	if (json == null) return json;
	return {
		'shifts': ((json['shifts'] as Array<any>).map(ListJobShiftsItemFromJSON)),
		'appraisals': ((json['appraisals'] as Array<any>).map(GetWorldJobResponseDataAppraisalsFromJSON)),
		'mine': GetWorldJobResponseDataMineFromJSON(json['mine']),
		'payOn': json['payOn'],
		'payNote': json['payNote'] ?? undefined,
	};
}
export function GetWorldJobResponseDataToJSON(value?: GetWorldJobResponseData | null): any {
	if (value == null) return value;
	return {
		'shifts': ((value.shifts as Array<any>).map(ListJobShiftsItemToJSON)),
		'appraisals': ((value.appraisals as Array<any>).map(GetWorldJobResponseDataAppraisalsToJSON)),
		'mine': GetWorldJobResponseDataMineToJSON(value.mine),
		'payOn': value.payOn,
		'payNote': value.payNote,
	};
}
