import { CreateSpatialStreetApplyResponseData, CreateSpatialStreetApplyResponseDataFromJSON, CreateSpatialStreetApplyResponseDataToJSON } from './CreateSpatialStreetApplyResponseData.ts';
export interface CreateSpatialStreetApplyResponse {
	data: CreateSpatialStreetApplyResponseData;
}
export function CreateSpatialStreetApplyResponseFromJSON(json: any): CreateSpatialStreetApplyResponse {
	return CreateSpatialStreetApplyResponseFromJSONTyped(json, false);
}
export function CreateSpatialStreetApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialStreetApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialStreetApplyResponseToJSON(value?: CreateSpatialStreetApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialStreetApplyResponseDataToJSON(value.data),
	};
}
