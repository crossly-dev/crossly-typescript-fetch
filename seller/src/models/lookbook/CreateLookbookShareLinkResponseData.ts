import { exists, mapValues } from '../../runtime.ts';
export interface CreateLookbookShareLinkResponseData {
  url: string;
  id: string;
  role: CreateLookbookShareLinkResponseDataRoleEnum;
  label?: string | null;
  expiresAt: Date;
  revokedAt?: Date | null;
  lastUsedAt?: Date | null;
  useCount: number;
  createdAt: Date;
}

export enum CreateLookbookShareLinkResponseDataRoleEnum {
  View = 'view',
  Comment = 'comment',
  Edit = 'edit'
}

export function CreateLookbookShareLinkResponseDataFromJSON(json: any): CreateLookbookShareLinkResponseData {
  return CreateLookbookShareLinkResponseDataFromJSONTyped(json, false);
}

export function CreateLookbookShareLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookShareLinkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'id': json['id'],
    'role': json['role'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'expiresAt': (new Date(json['expiresAt'])),
    'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
    'useCount': json['useCount'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function CreateLookbookShareLinkResponseDataToJSON(value?: CreateLookbookShareLinkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'id': value.id,
    'role': value.role,
    'label': value.label,
    'expiresAt': (value.expiresAt.toISOString()),
    'revokedAt': value.revokedAt === undefined ? undefined : (value.revokedAt === null ? null : value.revokedAt.toISOString()),
    'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
    'useCount': value.useCount,
    'createdAt': (value.createdAt.toISOString()),
  };
}

