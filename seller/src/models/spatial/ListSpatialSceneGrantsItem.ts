import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialSceneGrantsItem {
  id: string;
  userId?: string | null;
  role: string;
  expiresAt?: Date | null;
  acceptedAt?: Date | null;
  createdAt: Date;
  /**
   * An unaccepted invite is an open door; the UI shows it differently.
   */
  pending: boolean;
}

export function ListSpatialSceneGrantsItemFromJSON(json: any): ListSpatialSceneGrantsItem {
  return ListSpatialSceneGrantsItemFromJSONTyped(json, false);
}

export function ListSpatialSceneGrantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneGrantsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'role': json['role'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : (json['expiresAt'] === null ? null : new Date(json['expiresAt'])),
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : (json['acceptedAt'] === null ? null : new Date(json['acceptedAt'])),
    'createdAt': (new Date(json['createdAt'])),
    'pending': json['pending'],
  };
}

export function ListSpatialSceneGrantsItemToJSON(value?: ListSpatialSceneGrantsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'role': value.role,
    'expiresAt': value.expiresAt === undefined ? undefined : (value.expiresAt === null ? null : value.expiresAt.toISOString()),
    'acceptedAt': value.acceptedAt === undefined ? undefined : (value.acceptedAt === null ? null : value.acceptedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
    'pending': value.pending,
  };
}

