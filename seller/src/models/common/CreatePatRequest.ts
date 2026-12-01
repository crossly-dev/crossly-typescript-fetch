export interface CreatePatRequest {
	name: string;
	scopes: Array<string>;
	/** Omitted → this server's own environment (live on production, test in the sandbox; lib/crossly-env.ts). */
	environment?: CreatePatRequestEnvironmentEnum;
	/** Optional expiry in ISO format. NULL = never expires (until revoked). */
	expiresAt?: string | null;
}
export enum CreatePatRequestEnvironmentEnum {
	Live = 'live',
	Test = 'test'
}
export function CreatePatRequestFromJSON(json: any): CreatePatRequest {
	return CreatePatRequestFromJSONTyped(json, false);
}
export function CreatePatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePatRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'scopes': json['scopes'],
		'environment': json['environment'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
	};
}
export function CreatePatRequestToJSON(value?: CreatePatRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'scopes': value.scopes,
		'environment': value.environment,
		'expiresAt': value.expiresAt,
	};
}
