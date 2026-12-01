import { GetShowroomResponseData, GetShowroomResponseDataFromJSON, GetShowroomResponseDataToJSON } from './GetShowroomResponseData.ts';
export interface GetShowroomResponse {
	data: GetShowroomResponseData;
}
export function GetShowroomResponseFromJSON(json: any): GetShowroomResponse {
	return GetShowroomResponseFromJSONTyped(json, false);
}
export function GetShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomResponse {
	if (json == null) return json;
	return {
		'data': GetShowroomResponseDataFromJSON(json['data']),
	};
}
export function GetShowroomResponseToJSON(value?: GetShowroomResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetShowroomResponseDataToJSON(value.data),
	};
}
