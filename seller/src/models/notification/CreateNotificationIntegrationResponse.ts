import { exists, mapValues } from '../../runtime.ts';
export interface CreateNotificationIntegrationResponse {
  id: string;
  kind: CreateNotificationIntegrationResponseKindEnum;
}

export enum CreateNotificationIntegrationResponseKindEnum {
  Json = 'json',
  Teams = 'teams',
  Discord = 'discord',
  Slack = 'slack',
  Telegram = 'telegram',
  GoogleChat = 'google_chat',
  Mattermost = 'mattermost',
  Basecamp = 'basecamp',
  Zapier = 'zapier'
}

export function CreateNotificationIntegrationResponseFromJSON(json: any): CreateNotificationIntegrationResponse {
  return CreateNotificationIntegrationResponseFromJSONTyped(json, false);
}

export function CreateNotificationIntegrationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNotificationIntegrationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
  };
}

export function CreateNotificationIntegrationResponseToJSON(value?: CreateNotificationIntegrationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
  };
}

