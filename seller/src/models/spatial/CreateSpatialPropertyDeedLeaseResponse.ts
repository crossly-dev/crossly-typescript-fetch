import { CreateSpatialPropertyDeedLeaseResponseData, CreateSpatialPropertyDeedLeaseResponseDataFromJSON, CreateSpatialPropertyDeedLeaseResponseDataToJSON } from './CreateSpatialPropertyDeedLeaseResponseData.ts';
export interface CreateSpatialPropertyDeedLeaseResponse {
	data: CreateSpatialPropertyDeedLeaseResponseData;
}
export function CreateSpatialPropertyDeedLeaseResponseFromJSON(json: any): CreateSpatialPropertyDeedLeaseResponse {
	return CreateSpatialPropertyDeedLeaseResponseFromJSONTyped(json, false);
}
export function CreateSpatialPropertyDeedLeaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedLeaseResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialPropertyDeedLeaseResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialPropertyDeedLeaseResponseToJSON(value?: CreateSpatialPropertyDeedLeaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialPropertyDeedLeaseResponseDataToJSON(value.data),
	};
}
