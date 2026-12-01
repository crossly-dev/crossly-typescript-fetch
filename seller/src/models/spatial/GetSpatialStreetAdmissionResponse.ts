import { GetSpatialStreetAdmissionResponseData, GetSpatialStreetAdmissionResponseDataFromJSON, GetSpatialStreetAdmissionResponseDataToJSON } from './GetSpatialStreetAdmissionResponseData.ts';
export interface GetSpatialStreetAdmissionResponse {
	data: GetSpatialStreetAdmissionResponseData;
}
export function GetSpatialStreetAdmissionResponseFromJSON(json: any): GetSpatialStreetAdmissionResponse {
	return GetSpatialStreetAdmissionResponseFromJSONTyped(json, false);
}
export function GetSpatialStreetAdmissionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetAdmissionResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialStreetAdmissionResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialStreetAdmissionResponseToJSON(value?: GetSpatialStreetAdmissionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialStreetAdmissionResponseDataToJSON(value.data),
	};
}
