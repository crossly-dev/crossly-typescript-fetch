export interface UpdateIntegrationNotionSettingRequest {
	listings: boolean;
}
export function UpdateIntegrationNotionSettingRequestFromJSON(json: any): UpdateIntegrationNotionSettingRequest {
	return UpdateIntegrationNotionSettingRequestFromJSONTyped(json, false);
}
export function UpdateIntegrationNotionSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationNotionSettingRequest {
	if (json == null) return json;
	return {
		'listings': json['listings'],
	};
}
export function UpdateIntegrationNotionSettingRequestToJSON(value?: UpdateIntegrationNotionSettingRequest | null): any {
	if (value == null) return value;
	return {
		'listings': value.listings,
	};
}
