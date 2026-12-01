import { exists } from '../../runtime.ts';
import { CreateCrmIntegrationRequestSync, CreateCrmIntegrationRequestSyncFromJSON, CreateCrmIntegrationRequestSyncToJSON } from './CreateCrmIntegrationRequestSync.ts';
export interface CreateCrmIntegrationRequest {
	provider: CreateCrmIntegrationRequestProviderEnum;
	name: string;
	enabled?: boolean;
	config?: { [key: string]: any; };
	sync?: CreateCrmIntegrationRequestSync;
}
export enum CreateCrmIntegrationRequestProviderEnum {
	Custom = 'custom',
	Hubspot = 'hubspot',
	Salesforce = 'salesforce',
	Pipedrive = 'pipedrive',
	Zoho = 'zoho',
	Mailchimp = 'mailchimp'
}
export function CreateCrmIntegrationRequestFromJSON(json: any): CreateCrmIntegrationRequest {
	return CreateCrmIntegrationRequestFromJSONTyped(json, false);
}
export function CreateCrmIntegrationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'name': json['name'],
		'enabled': json['enabled'] ?? undefined,
		'config': json['config'] ?? undefined,
		'sync': !exists(json, 'sync') ? undefined : CreateCrmIntegrationRequestSyncFromJSON(json['sync']),
	};
}
export function CreateCrmIntegrationRequestToJSON(value?: CreateCrmIntegrationRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'name': value.name,
		'enabled': value.enabled,
		'config': value.config,
		'sync': CreateCrmIntegrationRequestSyncToJSON(value.sync),
	};
}
