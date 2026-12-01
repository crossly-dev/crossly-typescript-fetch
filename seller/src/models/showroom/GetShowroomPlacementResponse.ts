import { GetShowroomPlacementResponseData, GetShowroomPlacementResponseDataFromJSON, GetShowroomPlacementResponseDataToJSON } from './GetShowroomPlacementResponseData.ts';
export interface GetShowroomPlacementResponse {
	data: GetShowroomPlacementResponseData;
}
export function GetShowroomPlacementResponseFromJSON(json: any): GetShowroomPlacementResponse {
	return GetShowroomPlacementResponseFromJSONTyped(json, false);
}
export function GetShowroomPlacementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomPlacementResponse {
	if (json == null) return json;
	return {
		'data': GetShowroomPlacementResponseDataFromJSON(json['data']),
	};
}
export function GetShowroomPlacementResponseToJSON(value?: GetShowroomPlacementResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetShowroomPlacementResponseDataToJSON(value.data),
	};
}
