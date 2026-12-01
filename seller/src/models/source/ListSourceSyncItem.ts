import { exists, mapValues } from '../../runtime.ts';
import {
  ListSourceSyncItemSettings,
  ListSourceSyncItemSettingsFromJSON,
  ListSourceSyncItemSettingsFromJSONTyped,
  ListSourceSyncItemSettingsToJSON,
} from './ListSourceSyncItemSettings.ts';

export interface ListSourceSyncItem {
  platform: string;
  connected: boolean;
  webhooks: boolean;
  settings: ListSourceSyncItemSettings;
  webhooksRegisteredAt?: Date | null;
  webhookError?: string | null;
  lastEventAt?: Date | null;
  lastReconciledAt?: Date | null;
  lastError?: string | null;
  linkedProducts: number;
}

export function ListSourceSyncItemFromJSON(json: any): ListSourceSyncItem {
  return ListSourceSyncItemFromJSONTyped(json, false);
}

export function ListSourceSyncItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourceSyncItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'connected': json['connected'],
    'webhooks': json['webhooks'],
    'settings': ListSourceSyncItemSettingsFromJSON(json['settings']),
    'webhooksRegisteredAt': !exists(json, 'webhooksRegisteredAt') ? undefined : (json['webhooksRegisteredAt'] === null ? null : new Date(json['webhooksRegisteredAt'])),
    'webhookError': !exists(json, 'webhookError') ? undefined : json['webhookError'],
    'lastEventAt': !exists(json, 'lastEventAt') ? undefined : (json['lastEventAt'] === null ? null : new Date(json['lastEventAt'])),
    'lastReconciledAt': !exists(json, 'lastReconciledAt') ? undefined : (json['lastReconciledAt'] === null ? null : new Date(json['lastReconciledAt'])),
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'linkedProducts': json['linkedProducts'],
  };
}

export function ListSourceSyncItemToJSON(value?: ListSourceSyncItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'connected': value.connected,
    'webhooks': value.webhooks,
    'settings': ListSourceSyncItemSettingsToJSON(value.settings),
    'webhooksRegisteredAt': value.webhooksRegisteredAt === undefined ? undefined : (value.webhooksRegisteredAt === null ? null : value.webhooksRegisteredAt.toISOString()),
    'webhookError': value.webhookError,
    'lastEventAt': value.lastEventAt === undefined ? undefined : (value.lastEventAt === null ? null : value.lastEventAt.toISOString()),
    'lastReconciledAt': value.lastReconciledAt === undefined ? undefined : (value.lastReconciledAt === null ? null : value.lastReconciledAt.toISOString()),
    'lastError': value.lastError,
    'linkedProducts': value.linkedProducts,
  };
}

