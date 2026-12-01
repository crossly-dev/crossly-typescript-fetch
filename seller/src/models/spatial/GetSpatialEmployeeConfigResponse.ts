import { GetSpatialEmployeeConfigResponseData, GetSpatialEmployeeConfigResponseDataFromJSON, GetSpatialEmployeeConfigResponseDataToJSON } from './GetSpatialEmployeeConfigResponseData.ts';
export interface GetSpatialEmployeeConfigResponse {
	data: GetSpatialEmployeeConfigResponseData;
}
export function GetSpatialEmployeeConfigResponseFromJSON(json: any): GetSpatialEmployeeConfigResponse {
	return GetSpatialEmployeeConfigResponseFromJSONTyped(json, false);
}
export function GetSpatialEmployeeConfigResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmployeeConfigResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialEmployeeConfigResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialEmployeeConfigResponseToJSON(value?: GetSpatialEmployeeConfigResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialEmployeeConfigResponseDataToJSON(value.data),
	};
}
