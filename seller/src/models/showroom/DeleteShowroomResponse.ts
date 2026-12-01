import { DeleteShowroomResponseData, DeleteShowroomResponseDataFromJSON, DeleteShowroomResponseDataToJSON } from './DeleteShowroomResponseData.ts';
export interface DeleteShowroomResponse {
	data: DeleteShowroomResponseData;
}
export function DeleteShowroomResponseFromJSON(json: any): DeleteShowroomResponse {
	return DeleteShowroomResponseFromJSONTyped(json, false);
}
export function DeleteShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteShowroomResponse {
	if (json == null) return json;
	return {
		'data': DeleteShowroomResponseDataFromJSON(json['data']),
	};
}
export function DeleteShowroomResponseToJSON(value?: DeleteShowroomResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteShowroomResponseDataToJSON(value.data),
	};
}
