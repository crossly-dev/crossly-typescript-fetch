import { CreateSpatialPropertyDeedMaintenanceResponseData, CreateSpatialPropertyDeedMaintenanceResponseDataFromJSON, CreateSpatialPropertyDeedMaintenanceResponseDataToJSON } from './CreateSpatialPropertyDeedMaintenanceResponseData.ts';
export interface CreateSpatialPropertyDeedMaintenanceResponse {
	data: CreateSpatialPropertyDeedMaintenanceResponseData;
}
export function CreateSpatialPropertyDeedMaintenanceResponseFromJSON(json: any): CreateSpatialPropertyDeedMaintenanceResponse {
	return CreateSpatialPropertyDeedMaintenanceResponseFromJSONTyped(json, false);
}
export function CreateSpatialPropertyDeedMaintenanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedMaintenanceResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialPropertyDeedMaintenanceResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialPropertyDeedMaintenanceResponseToJSON(value?: CreateSpatialPropertyDeedMaintenanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialPropertyDeedMaintenanceResponseDataToJSON(value.data),
	};
}
