import { exists, mapValues } from '../../runtime.ts';
export interface UpdateNotificationIntegrationRequest {
  name?: string;
  enabled?: boolean;
  config?: { [key: string]: any; };
}

export function UpdateNotificationIntegrationRequestFromJSON(json: any): UpdateNotificationIntegrationRequest {
  return UpdateNotificationIntegrationRequestFromJSONTyped(json, false);
}

export function UpdateNotificationIntegrationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateNotificationIntegrationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'config': !exists(json, 'config') ? undefined : json['config'],
  };
}

export function UpdateNotificationIntegrationRequestToJSON(value?: UpdateNotificationIntegrationRequest | null): any {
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
  };
}

