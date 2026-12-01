export interface GetIntegrationSupabaseResponseDataProject {
	ref: string;
	name?: string | null;
	region?: string | null;
}
export function GetIntegrationSupabaseResponseDataProjectFromJSON(json: any): GetIntegrationSupabaseResponseDataProject {
	return GetIntegrationSupabaseResponseDataProjectFromJSONTyped(json, false);
}
export function GetIntegrationSupabaseResponseDataProjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSupabaseResponseDataProject {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'name': json['name'] ?? undefined,
		'region': json['region'] ?? undefined,
	};
}
export function GetIntegrationSupabaseResponseDataProjectToJSON(value?: GetIntegrationSupabaseResponseDataProject | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'name': value.name,
		'region': value.region,
	};
}
