import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCrmIntegrationRequestSyncSourcesItem,
  CreateCrmIntegrationRequestSyncSourcesItemFromJSON,
  CreateCrmIntegrationRequestSyncSourcesItemFromJSONTyped,
  CreateCrmIntegrationRequestSyncSourcesItemToJSON,
} from './CreateCrmIntegrationRequestSyncSourcesItem.ts';

export interface CreateCrmIntegrationRequestSync {
  sources?: Array<CreateCrmIntegrationRequestSyncSourcesItem>;
  marketingConsentOnly?: boolean;
  fieldMap?: { [key: string]: any; };
}

export function CreateCrmIntegrationRequestSyncFromJSON(json: any): CreateCrmIntegrationRequestSync {
  return CreateCrmIntegrationRequestSyncFromJSONTyped(json, false);
}

export function CreateCrmIntegrationRequestSyncFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationRequestSync {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sources': !exists(json, 'sources') ? undefined : ((json['sources'] as Array<any>).map(CreateCrmIntegrationRequestSyncSourcesItemFromJSON)),
    'marketingConsentOnly': !exists(json, 'marketingConsentOnly') ? undefined : json['marketingConsentOnly'],
    'fieldMap': !exists(json, 'fieldMap') ? undefined : json['fieldMap'],
  };
}

export function CreateCrmIntegrationRequestSyncToJSON(value?: CreateCrmIntegrationRequestSync | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sources': value.sources === undefined ? undefined : ((value.sources as Array<any>).map(CreateCrmIntegrationRequestSyncSourcesItemToJSON)),
    'marketingConsentOnly': value.marketingConsentOnly,
    'fieldMap': value.fieldMap,
  };
}

