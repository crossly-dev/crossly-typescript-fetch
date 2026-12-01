export interface CreateCreatorExperienceKeyRequest {
	name: string;
	scopes: Array<string>;
	ipAllowlist: Array<string>;
	experienceIds?: Array<string>;
	environment?: CreateCreatorExperienceKeyRequestEnvironmentEnum;
	expiresInDays?: number | null;
}
export enum CreateCreatorExperienceKeyRequestEnvironmentEnum {
	Live = 'live',
	Test = 'test'
}
export function CreateCreatorExperienceKeyRequestFromJSON(json: any): CreateCreatorExperienceKeyRequest {
	return CreateCreatorExperienceKeyRequestFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'scopes': json['scopes'],
		'ipAllowlist': json['ipAllowlist'],
		'experienceIds': json['experienceIds'] ?? undefined,
		'environment': json['environment'] ?? undefined,
		'expiresInDays': json['expiresInDays'] ?? undefined,
	};
}
export function CreateCreatorExperienceKeyRequestToJSON(value?: CreateCreatorExperienceKeyRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'scopes': value.scopes,
		'ipAllowlist': value.ipAllowlist,
		'experienceIds': value.experienceIds,
		'environment': value.environment,
		'expiresInDays': value.expiresInDays,
	};
}
