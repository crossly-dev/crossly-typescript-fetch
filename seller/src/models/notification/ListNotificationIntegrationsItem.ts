import { exists, mapValues } from '../../runtime.ts';
export interface ListNotificationIntegrationsItem {
  id: string;
  provider: string;
  kind: string;
  name: string;
  enabled: boolean;
  config: { [key: string]: any; };
  createdAt: Date;
}

export function ListNotificationIntegrationsItemFromJSON(json: any): ListNotificationIntegrationsItem {
  return ListNotificationIntegrationsItemFromJSONTyped(json, false);
}

export function ListNotificationIntegrationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNotificationIntegrationsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'provider': json['provider'],
    'kind': json['kind'],
    'name': json['name'],
    'enabled': json['enabled'],
    'config': json['config'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListNotificationIntegrationsItemToJSON(value?: ListNotificationIntegrationsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'provider': value.provider,
    'kind': value.kind,
    'name': value.name,
    'enabled': value.enabled,
    'config': value.config,
    'createdAt': (value.createdAt.toISOString()),
  };
}

