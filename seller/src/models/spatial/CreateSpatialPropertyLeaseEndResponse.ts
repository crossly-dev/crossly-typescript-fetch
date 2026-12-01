import { CreateSpatialPropertyLeaseEndResponseData, CreateSpatialPropertyLeaseEndResponseDataFromJSON, CreateSpatialPropertyLeaseEndResponseDataToJSON } from './CreateSpatialPropertyLeaseEndResponseData.ts';
export interface CreateSpatialPropertyLeaseEndResponse {
	data: CreateSpatialPropertyLeaseEndResponseData;
}
export function CreateSpatialPropertyLeaseEndResponseFromJSON(json: any): CreateSpatialPropertyLeaseEndResponse {
	return CreateSpatialPropertyLeaseEndResponseFromJSONTyped(json, false);
}
export function CreateSpatialPropertyLeaseEndResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseEndResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialPropertyLeaseEndResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialPropertyLeaseEndResponseToJSON(value?: CreateSpatialPropertyLeaseEndResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialPropertyLeaseEndResponseDataToJSON(value.data),
	};
}
