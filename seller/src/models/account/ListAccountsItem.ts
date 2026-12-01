import { exists, mapValues } from '../../runtime.ts';
export interface ListAccountsItem {
  id: string;
  platform: string;
  accountSlot: number;
  label?: string | null;
  platformUsername?: string | null;
  status: string;
  lastSyncedAt?: Date | null;
  createdAt: Date;
}

export function ListAccountsItemFromJSON(json: any): ListAccountsItem {
  return ListAccountsItemFromJSONTyped(json, false);
}

export function ListAccountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAccountsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'accountSlot': json['accountSlot'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'platformUsername': !exists(json, 'platformUsername') ? undefined : json['platformUsername'],
    'status': json['status'],
    'lastSyncedAt': !exists(json, 'lastSyncedAt') ? undefined : (json['lastSyncedAt'] === null ? null : new Date(json['lastSyncedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListAccountsItemToJSON(value?: ListAccountsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'label': value.label,
    'platformUsername': value.platformUsername,
    'status': value.status,
    'lastSyncedAt': value.lastSyncedAt === undefined ? undefined : (value.lastSyncedAt === null ? null : value.lastSyncedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

