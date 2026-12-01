import { CreateSpatialPropertyLeaseRentResponseData, CreateSpatialPropertyLeaseRentResponseDataFromJSON, CreateSpatialPropertyLeaseRentResponseDataToJSON } from './CreateSpatialPropertyLeaseRentResponseData.ts';
export interface CreateSpatialPropertyLeaseRentResponse {
	data: CreateSpatialPropertyLeaseRentResponseData;
}
export function CreateSpatialPropertyLeaseRentResponseFromJSON(json: any): CreateSpatialPropertyLeaseRentResponse {
	return CreateSpatialPropertyLeaseRentResponseFromJSONTyped(json, false);
}
export function CreateSpatialPropertyLeaseRentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseRentResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialPropertyLeaseRentResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialPropertyLeaseRentResponseToJSON(value?: CreateSpatialPropertyLeaseRentResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialPropertyLeaseRentResponseDataToJSON(value.data),
	};
}
