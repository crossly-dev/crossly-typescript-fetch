import { CreateSpatialPropertyDeedListResponseData, CreateSpatialPropertyDeedListResponseDataFromJSON, CreateSpatialPropertyDeedListResponseDataToJSON } from './CreateSpatialPropertyDeedListResponseData.ts';
export interface CreateSpatialPropertyDeedListResponse {
	data: CreateSpatialPropertyDeedListResponseData;
}
export function CreateSpatialPropertyDeedListResponseFromJSON(json: any): CreateSpatialPropertyDeedListResponse {
	return CreateSpatialPropertyDeedListResponseFromJSONTyped(json, false);
}
export function CreateSpatialPropertyDeedListResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedListResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialPropertyDeedListResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialPropertyDeedListResponseToJSON(value?: CreateSpatialPropertyDeedListResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialPropertyDeedListResponseDataToJSON(value.data),
	};
}
