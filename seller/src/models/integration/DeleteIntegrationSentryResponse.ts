export interface DeleteIntegrationSentryResponse {
	success: boolean;
	orgSlug: string;
}
export function DeleteIntegrationSentryResponseFromJSON(json: any): DeleteIntegrationSentryResponse {
	return DeleteIntegrationSentryResponseFromJSONTyped(json, false);
}
export function DeleteIntegrationSentryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteIntegrationSentryResponse {
	if (json == null) return json;
	return {
		'success': json['success'],
		'orgSlug': json['orgSlug'],
	};
}
export function DeleteIntegrationSentryResponseToJSON(value?: DeleteIntegrationSentryResponse | null): any {
	if (value == null) return value;
	return {
		'success': value.success,
		'orgSlug': value.orgSlug,
	};
}
