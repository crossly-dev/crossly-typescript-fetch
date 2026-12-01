import { exists } from '../../runtime.ts';
import { CreateCrmIntegrationRequestSyncSourcesItem, CreateCrmIntegrationRequestSyncSourcesItemFromJSON, CreateCrmIntegrationRequestSyncSourcesItemToJSON } from './CreateCrmIntegrationRequestSyncSourcesItem.ts';
export interface CreateCrmIntegrationRequestSync {
	sources?: Array<CreateCrmIntegrationRequestSyncSourcesItem>;
	marketingConsentOnly?: boolean;
	fieldMap?: { [key: string]: any; };
}
export function CreateCrmIntegrationRequestSyncFromJSON(json: any): CreateCrmIntegrationRequestSync {
	return CreateCrmIntegrationRequestSyncFromJSONTyped(json, false);
}
export function CreateCrmIntegrationRequestSyncFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationRequestSync {
	if (json == null) return json;
	return {
		'sources': !exists(json, 'sources') ? undefined : ((json['sources'] as Array<any>).map(CreateCrmIntegrationRequestSyncSourcesItemFromJSON)),
		'marketingConsentOnly': json['marketingConsentOnly'] ?? undefined,
		'fieldMap': json['fieldMap'] ?? undefined,
	};
}
export function CreateCrmIntegrationRequestSyncToJSON(value?: CreateCrmIntegrationRequestSync | null): any {
	if (value == null) return value;
	return {
		'sources': value.sources === undefined ? undefined : ((value.sources as Array<any>).map(CreateCrmIntegrationRequestSyncSourcesItemToJSON)),
		'marketingConsentOnly': value.marketingConsentOnly,
		'fieldMap': value.fieldMap,
	};
}
