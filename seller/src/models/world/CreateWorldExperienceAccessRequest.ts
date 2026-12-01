export interface CreateWorldExperienceAccessRequest {
	visibility: CreateWorldExperienceAccessRequestVisibilityEnum;
}
export enum CreateWorldExperienceAccessRequestVisibilityEnum {
	Private = 'private',
	Unlisted = 'unlisted',
	Public = 'public',
	Friends = 'friends'
}
export function CreateWorldExperienceAccessRequestFromJSON(json: any): CreateWorldExperienceAccessRequest {
	return CreateWorldExperienceAccessRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceAccessRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAccessRequest {
	if (json == null) return json;
	return {
		'visibility': json['visibility'],
	};
}
export function CreateWorldExperienceAccessRequestToJSON(value?: CreateWorldExperienceAccessRequest | null): any {
	if (value == null) return value;
	return {
		'visibility': value.visibility,
	};
}
