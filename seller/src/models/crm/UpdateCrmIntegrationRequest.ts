import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCrmIntegrationRequestSync,
  CreateCrmIntegrationRequestSyncFromJSON,
  CreateCrmIntegrationRequestSyncFromJSONTyped,
  CreateCrmIntegrationRequestSyncToJSON,
} from './CreateCrmIntegrationRequestSync.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'config': !exists(json, 'config') ? undefined : json['config'],
    'sync': !exists(json, 'sync') ? undefined : CreateCrmIntegrationRequestSyncFromJSON(json['sync']),
  };
}

export function UpdateCrmIntegrationRequestToJSON(value?: UpdateCrmIntegrationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'enabled': value.enabled,
    'config': value.config,
    'sync': CreateCrmIntegrationRequestSyncToJSON(value.sync),
  };
}

