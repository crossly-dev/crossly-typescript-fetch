export interface CreateWorldStaffAssignmentRateWorkerRequest {
	reliability: number;
	skill: number;
	conduct: number;
	comment?: string | null;
}
export function CreateWorldStaffAssignmentRateWorkerRequestFromJSON(json: any): CreateWorldStaffAssignmentRateWorkerRequest {
	return CreateWorldStaffAssignmentRateWorkerRequestFromJSONTyped(json, false);
}
export function CreateWorldStaffAssignmentRateWorkerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffAssignmentRateWorkerRequest {
	if (json == null) return json;
	return {
		'reliability': json['reliability'],
		'skill': json['skill'],
		'conduct': json['conduct'],
		'comment': json['comment'] ?? undefined,
	};
}
export function CreateWorldStaffAssignmentRateWorkerRequestToJSON(value?: CreateWorldStaffAssignmentRateWorkerRequest | null): any {
	if (value == null) return value;
	return {
		'reliability': value.reliability,
		'skill': value.skill,
		'conduct': value.conduct,
		'comment': value.comment,
	};
}
