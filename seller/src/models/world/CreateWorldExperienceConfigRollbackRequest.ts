export interface CreateWorldExperienceConfigRollbackRequest {
	version: number;
}
export function CreateWorldExperienceConfigRollbackRequestFromJSON(json: any): CreateWorldExperienceConfigRollbackRequest {
	return CreateWorldExperienceConfigRollbackRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceConfigRollbackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceConfigRollbackRequest {
	if (json == null) return json;
	return {
		'version': json['version'],
	};
}
export function CreateWorldExperienceConfigRollbackRequestToJSON(value?: CreateWorldExperienceConfigRollbackRequest | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
	};
}
