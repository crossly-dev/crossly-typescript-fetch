import { GetWorldAttendantResponseData, GetWorldAttendantResponseDataFromJSON, GetWorldAttendantResponseDataToJSON } from './GetWorldAttendantResponseData.ts';
export interface GetWorldAttendantResponse {
	data: GetWorldAttendantResponseData;
}
export function GetWorldAttendantResponseFromJSON(json: any): GetWorldAttendantResponse {
	return GetWorldAttendantResponseFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponse {
	if (json == null) return json;
	return {
		'data': GetWorldAttendantResponseDataFromJSON(json['data']),
	};
}
export function GetWorldAttendantResponseToJSON(value?: GetWorldAttendantResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldAttendantResponseDataToJSON(value.data),
	};
}
