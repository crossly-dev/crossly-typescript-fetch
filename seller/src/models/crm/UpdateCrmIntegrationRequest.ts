import { exists } from '../../runtime.ts';
import { CreateCrmIntegrationRequestSync, CreateCrmIntegrationRequestSyncFromJSON, CreateCrmIntegrationRequestSyncToJSON } from './CreateCrmIntegrationRequestSync.ts';
export interface UpdateCrmIntegrationRequest {
	name?: string;
	enabled?: boolean;
	config?: { [key: string]: any; };
	sync?: CreateCrmIntegrationRequestSync;
}
export function UpdateCrmIntegrationRequestFromJSON(json: any): UpdateCrmIntegrationRequest {
	return UpdateCrmIntegrationRequestFromJSONTyped(json, false);
}
export function UpdateCrmIntegrationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCrmIntegrationRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'config': json['config'] ?? undefined,
		'sync': !exists(json, 'sync') ? undefined : CreateCrmIntegrationRequestSyncFromJSON(json['sync']),
	};
}
export function UpdateCrmIntegrationRequestToJSON(value?: UpdateCrmIntegrationRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'enabled': value.enabled,
		'config': value.config,
		'sync': CreateCrmIntegrationRequestSyncToJSON(value.sync),
	};
}
