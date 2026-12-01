export interface UpdateIntegrationSupabaseProjectRequest {
	ref: string;
}
export function UpdateIntegrationSupabaseProjectRequestFromJSON(json: any): UpdateIntegrationSupabaseProjectRequest {
	return UpdateIntegrationSupabaseProjectRequestFromJSONTyped(json, false);
}
export function UpdateIntegrationSupabaseProjectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationSupabaseProjectRequest {
	if (json == null) return json;
	return {
		'ref': json['ref'],
	};
}
export function UpdateIntegrationSupabaseProjectRequestToJSON(value?: UpdateIntegrationSupabaseProjectRequest | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
	};
}
