import { UpdateWorldAttendantResponseData, UpdateWorldAttendantResponseDataFromJSON, UpdateWorldAttendantResponseDataToJSON } from './UpdateWorldAttendantResponseData.ts';
export interface UpdateWorldAttendantResponse {
	data: UpdateWorldAttendantResponseData;
}
export function UpdateWorldAttendantResponseFromJSON(json: any): UpdateWorldAttendantResponse {
	return UpdateWorldAttendantResponseFromJSONTyped(json, false);
}
export function UpdateWorldAttendantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldAttendantResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldAttendantResponseToJSON(value?: UpdateWorldAttendantResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldAttendantResponseDataToJSON(value.data),
	};
}
