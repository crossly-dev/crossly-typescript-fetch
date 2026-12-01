export interface CreateCreatorExperienceKeyResponseN201DataKey {
	id?: string;
	name?: string;
	prefix?: string;
	environment?: string;
	scopes?: Array<string>;
	experienceIds?: Array<string>;
	ipAllowlist?: Array<string>;
	expiresAt?: string | null;
	lastUsedAt?: string | null;
	lastUsedIp?: string | null;
	rotatedFromId?: string | null;
	createdAt?: string;
}
export function CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json: any): CreateCreatorExperienceKeyResponseN201DataKey {
	return CreateCreatorExperienceKeyResponseN201DataKeyFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyResponseN201DataKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponseN201DataKey {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'name': json['name'] ?? undefined,
		'prefix': json['prefix'] ?? undefined,
		'environment': json['environment'] ?? undefined,
		'scopes': json['scopes'] ?? undefined,
		'experienceIds': json['experienceIds'] ?? undefined,
		'ipAllowlist': json['ipAllowlist'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'lastUsedAt': json['lastUsedAt'] ?? undefined,
		'lastUsedIp': json['lastUsedIp'] ?? undefined,
		'rotatedFromId': json['rotatedFromId'] ?? undefined,
		'createdAt': json['createdAt'] ?? undefined,
	};
}
export function CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value?: CreateCreatorExperienceKeyResponseN201DataKey | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'prefix': value.prefix,
		'environment': value.environment,
		'scopes': value.scopes,
		'experienceIds': value.experienceIds,
		'ipAllowlist': value.ipAllowlist,
		'expiresAt': value.expiresAt,
		'lastUsedAt': value.lastUsedAt,
		'lastUsedIp': value.lastUsedIp,
		'rotatedFromId': value.rotatedFromId,
		'createdAt': value.createdAt,
	};
}
