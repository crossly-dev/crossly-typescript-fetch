export interface UpdateNotificationIntegrationRequest {
	name?: string;
	enabled?: boolean;
	config?: { [key: string]: any; };
}
export function UpdateNotificationIntegrationRequestFromJSON(json: any): UpdateNotificationIntegrationRequest {
	return UpdateNotificationIntegrationRequestFromJSONTyped(json, false);
}
export function UpdateNotificationIntegrationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateNotificationIntegrationRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'config': json['config'] ?? undefined,
	};
}
export function UpdateNotificationIntegrationRequestToJSON(value?: UpdateNotificationIntegrationRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'enabled': value.enabled,
		'config': value.config,
	};
}
