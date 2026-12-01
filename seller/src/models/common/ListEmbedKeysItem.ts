import { exists, mapValues } from '../../runtime.ts';
export interface ListEmbedKeysItem {
  id: string;
  key: string;
  name: string;
  allowedOrigins: Array<string>;
  environment: string;
  lastUsedAt?: Date | null;
  createdAt: Date;
}

export function ListEmbedKeysItemFromJSON(json: any): ListEmbedKeysItem {
  return ListEmbedKeysItemFromJSONTyped(json, false);
}

export function ListEmbedKeysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEmbedKeysItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'key': json['key'],
    'name': json['name'],
    'allowedOrigins': json['allowedOrigins'],
    'environment': json['environment'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListEmbedKeysItemToJSON(value?: ListEmbedKeysItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'key': value.key,
    'name': value.name,
    'allowedOrigins': value.allowedOrigins,
    'environment': value.environment,
    'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

