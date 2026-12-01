export interface ListCreatorExperienceKeysItem {
	id: string;
	name: string;
	prefix: string;
	environment: string;
	scopes: Array<string>;
	experienceIds: Array<string>;
	ipAllowlist: Array<string>;
	expiresAt?: string | null;
	lastUsedAt?: string | null;
	lastUsedIp?: string | null;
	rotatedFromId?: string | null;
	createdAt: string;
}
export function ListCreatorExperienceKeysItemFromJSON(json: any): ListCreatorExperienceKeysItem {
	return ListCreatorExperienceKeysItemFromJSONTyped(json, false);
}
export function ListCreatorExperienceKeysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorExperienceKeysItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'prefix': json['prefix'],
		'environment': json['environment'],
		'scopes': json['scopes'],
		'experienceIds': json['experienceIds'],
		'ipAllowlist': json['ipAllowlist'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'lastUsedAt': json['lastUsedAt'] ?? undefined,
		'lastUsedIp': json['lastUsedIp'] ?? undefined,
		'rotatedFromId': json['rotatedFromId'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListCreatorExperienceKeysItemToJSON(value?: ListCreatorExperienceKeysItem | null): any {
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
