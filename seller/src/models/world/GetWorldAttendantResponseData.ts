import { exists } from '../../runtime.ts';
import { GetWorldAttendantResponseDataAiKey, GetWorldAttendantResponseDataAiKeyFromJSON, GetWorldAttendantResponseDataAiKeyToJSON } from './GetWorldAttendantResponseDataAiKey.ts';
import { GetWorldAttendantResponseDataAttendant, GetWorldAttendantResponseDataAttendantFromJSON, GetWorldAttendantResponseDataAttendantToJSON } from './GetWorldAttendantResponseDataAttendant.ts';
export interface GetWorldAttendantResponseData {
	attendant?: GetWorldAttendantResponseDataAttendant | null;
	aiKey: GetWorldAttendantResponseDataAiKey;
}
export function GetWorldAttendantResponseDataFromJSON(json: any): GetWorldAttendantResponseData {
	return GetWorldAttendantResponseDataFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseData {
	if (json == null) return json;
	return {
		'attendant': !exists(json, 'attendant') ? undefined : GetWorldAttendantResponseDataAttendantFromJSON(json['attendant']),
		'aiKey': GetWorldAttendantResponseDataAiKeyFromJSON(json['aiKey']),
	};
}
export function GetWorldAttendantResponseDataToJSON(value?: GetWorldAttendantResponseData | null): any {
	if (value == null) return value;
	return {
		'attendant': GetWorldAttendantResponseDataAttendantToJSON(value.attendant),
		'aiKey': GetWorldAttendantResponseDataAiKeyToJSON(value.aiKey),
	};
}
