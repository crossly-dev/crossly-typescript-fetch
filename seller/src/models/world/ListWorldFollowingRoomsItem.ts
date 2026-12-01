import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldFollowingRoomsItem {
  sceneId: string;
  name: string;
  publicSlug?: string | null;
  categorySlug?: string | null;
  ownerId: string;
  ownerName?: string | null;
  updatedAt: Date;
}

export function ListWorldFollowingRoomsItemFromJSON(json: any): ListWorldFollowingRoomsItem {
  return ListWorldFollowingRoomsItemFromJSONTyped(json, false);
}

export function ListWorldFollowingRoomsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFollowingRoomsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'name': json['name'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'ownerId': json['ownerId'],
    'ownerName': !exists(json, 'ownerName') ? undefined : json['ownerName'],
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function ListWorldFollowingRoomsItemToJSON(value?: ListWorldFollowingRoomsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'name': value.name,
    'publicSlug': value.publicSlug,
    'categorySlug': value.categorySlug,
    'ownerId': value.ownerId,
    'ownerName': value.ownerName,
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

