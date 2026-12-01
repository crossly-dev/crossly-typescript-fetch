import { exists, mapValues } from '../../runtime.ts';
export interface ListPatItem {
  id: string;
  name: string;
  prefix: string;
  scopes: Array<string>;
  environment: string;
  lastUsedAt?: Date | null;
  expiresAt?: Date | null;
  revokedAt?: Date | null;
  createdAt: Date;
}

export function ListPatItemFromJSON(json: any): ListPatItem {
  return ListPatItemFromJSONTyped(json, false);
}

export function ListPatItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPatItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'prefix': json['prefix'],
    'scopes': json['scopes'],
    'environment': json['environment'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
    'expiresAt': !exists(json, 'expiresAt') ? undefined : (json['expiresAt'] === null ? null : new Date(json['expiresAt'])),
    'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListPatItemToJSON(value?: ListPatItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'prefix': value.prefix,
    'scopes': value.scopes,
    'environment': value.environment,
    'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
    'expiresAt': value.expiresAt === undefined ? undefined : (value.expiresAt === null ? null : value.expiresAt.toISOString()),
    'revokedAt': value.revokedAt === undefined ? undefined : (value.revokedAt === null ? null : value.revokedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

