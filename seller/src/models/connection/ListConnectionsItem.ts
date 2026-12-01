import { exists, mapValues } from '../../runtime.ts';
export interface ListConnectionsItem {
  attachedToStore?: boolean | null;
  id: string;
  platform: string;
  isActive: boolean;
  shopUrl?: string | null;
  lastSeenActive?: Date | null;
  tokenExpiresAt?: Date | null;
  createdAt?: Date | null;
}

export function ListConnectionsItemFromJSON(json: any): ListConnectionsItem {
  return ListConnectionsItemFromJSONTyped(json, false);
}

export function ListConnectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'attachedToStore': !exists(json, 'attachedToStore') ? undefined : json['attachedToStore'],
    'id': json['id'],
    'platform': json['platform'],
    'isActive': json['isActive'],
    'shopUrl': !exists(json, 'shopUrl') ? undefined : json['shopUrl'],
    'lastSeenActive': !exists(json, 'lastSeenActive') ? undefined : (json['lastSeenActive'] === null ? null : new Date(json['lastSeenActive'])),
    'tokenExpiresAt': !exists(json, 'tokenExpiresAt') ? undefined : (json['tokenExpiresAt'] === null ? null : new Date(json['tokenExpiresAt'])),
    'createdAt': !exists(json, 'createdAt') ? undefined : (json['createdAt'] === null ? null : new Date(json['createdAt'])),
  };
}

export function ListConnectionsItemToJSON(value?: ListConnectionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'attachedToStore': value.attachedToStore,
    'id': value.id,
    'platform': value.platform,
    'isActive': value.isActive,
    'shopUrl': value.shopUrl,
    'lastSeenActive': value.lastSeenActive === undefined ? undefined : (value.lastSeenActive === null ? null : value.lastSeenActive.toISOString()),
    'tokenExpiresAt': value.tokenExpiresAt === undefined ? undefined : (value.tokenExpiresAt === null ? null : value.tokenExpiresAt.toISOString()),
    'createdAt': value.createdAt === undefined ? undefined : (value.createdAt === null ? null : value.createdAt.toISOString()),
  };
}

