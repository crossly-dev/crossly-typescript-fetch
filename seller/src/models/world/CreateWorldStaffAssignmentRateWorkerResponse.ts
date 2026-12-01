import { CreateWorldStaffAssignmentRateWorkerResponseData, CreateWorldStaffAssignmentRateWorkerResponseDataFromJSON, CreateWorldStaffAssignmentRateWorkerResponseDataToJSON } from './CreateWorldStaffAssignmentRateWorkerResponseData.ts';
export interface CreateWorldStaffAssignmentRateWorkerResponse {
	data: CreateWorldStaffAssignmentRateWorkerResponseData;
}
export function CreateWorldStaffAssignmentRateWorkerResponseFromJSON(json: any): CreateWorldStaffAssignmentRateWorkerResponse {
	return CreateWorldStaffAssignmentRateWorkerResponseFromJSONTyped(json, false);
}
export function CreateWorldStaffAssignmentRateWorkerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffAssignmentRateWorkerResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldStaffAssignmentRateWorkerResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldStaffAssignmentRateWorkerResponseToJSON(value?: CreateWorldStaffAssignmentRateWorkerResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldStaffAssignmentRateWorkerResponseDataToJSON(value.data),
	};
}
