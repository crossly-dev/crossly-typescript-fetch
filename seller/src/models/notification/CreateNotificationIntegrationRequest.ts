import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'name': json['name'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'config': !exists(json, 'config') ? undefined : json['config'],
  };
}

export function CreateNotificationIntegrationRequestToJSON(value?: CreateNotificationIntegrationRequest | null): any {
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
  };
}

