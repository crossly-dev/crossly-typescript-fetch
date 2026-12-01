export interface CreateWorldStaffAssignmentRateWorkerResponseData {
	rated: boolean;
}
export function CreateWorldStaffAssignmentRateWorkerResponseDataFromJSON(json: any): CreateWorldStaffAssignmentRateWorkerResponseData {
	return CreateWorldStaffAssignmentRateWorkerResponseDataFromJSONTyped(json, false);
}
export function CreateWorldStaffAssignmentRateWorkerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffAssignmentRateWorkerResponseData {
	if (json == null) return json;
	return {
		'rated': json['rated'],
	};
}
export function CreateWorldStaffAssignmentRateWorkerResponseDataToJSON(value?: CreateWorldStaffAssignmentRateWorkerResponseData | null): any {
	if (value == null) return value;
	return {
		'rated': value.rated,
	};
}
