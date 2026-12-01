export interface CreateCreatorExperienceKeyRotateRequest {
	overlapHours?: number;
}
export function CreateCreatorExperienceKeyRotateRequestFromJSON(json: any): CreateCreatorExperienceKeyRotateRequest {
	return CreateCreatorExperienceKeyRotateRequestFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateRequest {
	if (json == null) return json;
	return {
		'overlapHours': json['overlapHours'] ?? undefined,
	};
}
export function CreateCreatorExperienceKeyRotateRequestToJSON(value?: CreateCreatorExperienceKeyRotateRequest | null): any {
	if (value == null) return value;
	return {
		'overlapHours': value.overlapHours,
	};
}
