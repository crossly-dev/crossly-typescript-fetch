import { CreateShowroomPlacementResponseData, CreateShowroomPlacementResponseDataFromJSON, CreateShowroomPlacementResponseDataToJSON } from './CreateShowroomPlacementResponseData.ts';
export interface CreateShowroomPlacementResponse {
	data: CreateShowroomPlacementResponseData;
}
export function CreateShowroomPlacementResponseFromJSON(json: any): CreateShowroomPlacementResponse {
	return CreateShowroomPlacementResponseFromJSONTyped(json, false);
}
export function CreateShowroomPlacementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomPlacementResponse {
	if (json == null) return json;
	return {
		'data': CreateShowroomPlacementResponseDataFromJSON(json['data']),
	};
}
export function CreateShowroomPlacementResponseToJSON(value?: CreateShowroomPlacementResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateShowroomPlacementResponseDataToJSON(value.data),
	};
}
