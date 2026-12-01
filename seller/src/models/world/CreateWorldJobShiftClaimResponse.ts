import { ListJobShiftsItem, ListJobShiftsItemFromJSON, ListJobShiftsItemToJSON } from '../common/ListJobShiftsItem.ts';
export interface CreateWorldJobShiftClaimResponse {
	data: ListJobShiftsItem;
}
export function CreateWorldJobShiftClaimResponseFromJSON(json: any): CreateWorldJobShiftClaimResponse {
	return CreateWorldJobShiftClaimResponseFromJSONTyped(json, false);
}
export function CreateWorldJobShiftClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobShiftClaimResponse {
	if (json == null) return json;
	return {
		'data': ListJobShiftsItemFromJSON(json['data']),
	};
}
export function CreateWorldJobShiftClaimResponseToJSON(value?: CreateWorldJobShiftClaimResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListJobShiftsItemToJSON(value.data),
	};
}
