import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCrmIntegrationRequestSync,
  CreateCrmIntegrationRequestSyncFromJSON,
  CreateCrmIntegrationRequestSyncFromJSONTyped,
  CreateCrmIntegrationRequestSyncToJSON,
} from './CreateCrmIntegrationRequestSync.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'name': json['name'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'config': !exists(json, 'config') ? undefined : json['config'],
    'sync': !exists(json, 'sync') ? undefined : CreateCrmIntegrationRequestSyncFromJSON(json['sync']),
  };
}

export function CreateCrmIntegrationRequestToJSON(value?: CreateCrmIntegrationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'name': value.name,
    'enabled': value.enabled,
    'config': value.config,
    'sync': CreateCrmIntegrationRequestSyncToJSON(value.sync),
  };
}

