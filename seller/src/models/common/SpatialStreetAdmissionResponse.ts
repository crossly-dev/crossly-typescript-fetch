import { SpatialStreetAdmissionResponseData, SpatialStreetAdmissionResponseDataFromJSON, SpatialStreetAdmissionResponseDataToJSON } from './SpatialStreetAdmissionResponseData.ts';
export interface SpatialStreetAdmissionResponse {
	data: SpatialStreetAdmissionResponseData;
}
export function SpatialStreetAdmissionResponseFromJSON(json: any): SpatialStreetAdmissionResponse {
	return SpatialStreetAdmissionResponseFromJSONTyped(json, false);
}
export function SpatialStreetAdmissionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialStreetAdmissionResponse {
	if (json == null) return json;
	return {
		'data': SpatialStreetAdmissionResponseDataFromJSON(json['data']),
	};
}
export function SpatialStreetAdmissionResponseToJSON(value?: SpatialStreetAdmissionResponse | null): any {
	if (value == null) return value;
	return {
		'data': SpatialStreetAdmissionResponseDataToJSON(value.data),
	};
}
