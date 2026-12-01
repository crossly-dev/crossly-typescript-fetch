import { UpdateSpatialEmployeeConfigResponseData, UpdateSpatialEmployeeConfigResponseDataFromJSON, UpdateSpatialEmployeeConfigResponseDataToJSON } from './UpdateSpatialEmployeeConfigResponseData.ts';
export interface UpdateSpatialEmployeeConfigResponse {
	data: UpdateSpatialEmployeeConfigResponseData;
}
export function UpdateSpatialEmployeeConfigResponseFromJSON(json: any): UpdateSpatialEmployeeConfigResponse {
	return UpdateSpatialEmployeeConfigResponseFromJSONTyped(json, false);
}
export function UpdateSpatialEmployeeConfigResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialEmployeeConfigResponse {
	if (json == null) return json;
	return {
		'data': UpdateSpatialEmployeeConfigResponseDataFromJSON(json['data']),
	};
}
export function UpdateSpatialEmployeeConfigResponseToJSON(value?: UpdateSpatialEmployeeConfigResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateSpatialEmployeeConfigResponseDataToJSON(value.data),
	};
}
