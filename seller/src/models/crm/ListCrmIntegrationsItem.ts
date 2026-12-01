import { exists, mapValues } from '../../runtime.ts';
import {
  ListCrmIntegrationsItemSync,
  ListCrmIntegrationsItemSyncFromJSON,
  ListCrmIntegrationsItemSyncFromJSONTyped,
  ListCrmIntegrationsItemSyncToJSON,
} from './ListCrmIntegrationsItemSync.ts';

export interface ListCrmIntegrationsItem {
  id: string;
  provider: string;
  providerLabel: string;
  name: string;
  enabled: boolean;
  /**
   * Connected through OAuth (reconnect, not re-key).
   */
  oauth: boolean;
  config: { [key: string]: any; };
  sync: ListCrmIntegrationsItemSync;
  storefrontId?: string | null;
  lastUsedAt?: Date | null;
  lastErrorAt?: Date | null;
  lastError?: string | null;
  createdAt: Date;
}

export function ListCrmIntegrationsItemFromJSON(json: any): ListCrmIntegrationsItem {
  return ListCrmIntegrationsItemFromJSONTyped(json, false);
}

export function ListCrmIntegrationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCrmIntegrationsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'provider': json['provider'],
    'providerLabel': json['providerLabel'],
    'name': json['name'],
    'enabled': json['enabled'],
    'oauth': json['oauth'],
    'config': json['config'],
    'sync': ListCrmIntegrationsItemSyncFromJSON(json['sync']),
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
    'lastErrorAt': !exists(json, 'lastErrorAt') ? undefined : (json['lastErrorAt'] === null ? null : new Date(json['lastErrorAt'])),
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListCrmIntegrationsItemToJSON(value?: ListCrmIntegrationsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'provider': value.provider,
    'providerLabel': value.providerLabel,
    'name': value.name,
    'enabled': value.enabled,
    'oauth': value.oauth,
    'config': value.config,
    'sync': ListCrmIntegrationsItemSyncToJSON(value.sync),
    'storefrontId': value.storefrontId,
    'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
    'lastErrorAt': value.lastErrorAt === undefined ? undefined : (value.lastErrorAt === null ? null : value.lastErrorAt.toISOString()),
    'lastError': value.lastError,
    'createdAt': (value.createdAt.toISOString()),
  };
}

