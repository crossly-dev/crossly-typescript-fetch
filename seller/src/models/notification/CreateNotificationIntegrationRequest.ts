export interface CreateNotificationIntegrationRequest {
	provider: CreateNotificationIntegrationRequestProviderEnum;
	name: string;
	enabled?: boolean;
	config?: { [key: string]: any; };
}
export enum CreateNotificationIntegrationRequestProviderEnum {
	Discord = 'discord',
	Slack = 'slack',
	Webhook = 'webhook'
}
export function CreateNotificationIntegrationRequestFromJSON(json: any): CreateNotificationIntegrationRequest {
	return CreateNotificationIntegrationRequestFromJSONTyped(json, false);
}
export function CreateNotificationIntegrationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNotificationIntegrationRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'name': json['name'],
		'enabled': json['enabled'] ?? undefined,
		'config': json['config'] ?? undefined,
	};
}
export function CreateNotificationIntegrationRequestToJSON(value?: CreateNotificationIntegrationRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'name': value.name,
		'enabled': value.enabled,
		'config': value.config,
	};
}
