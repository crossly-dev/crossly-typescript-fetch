export interface CreateWorldExperiencePlaytesterRequest {
	handle: string;
}
export function CreateWorldExperiencePlaytesterRequestFromJSON(json: any): CreateWorldExperiencePlaytesterRequest {
	return CreateWorldExperiencePlaytesterRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaytesterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaytesterRequest {
	if (json == null) return json;
	return {
		'handle': json['handle'],
	};
}
export function CreateWorldExperiencePlaytesterRequestToJSON(value?: CreateWorldExperiencePlaytesterRequest | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
	};
}
