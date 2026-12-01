import { exists, mapValues } from '../../runtime.ts';
import {
  SpatialSceneResponseDataSettings,
  SpatialSceneResponseDataSettingsFromJSON,
  SpatialSceneResponseDataSettingsFromJSONTyped,
  SpatialSceneResponseDataSettingsToJSON,
} from './SpatialSceneResponseDataSettings.ts';

export interface SpatialSceneResponseData {
  id: string;
  userId: string;
  /**
   * 'collection' | 'warehouse'
   * 
   * Same renderer, opposite contracts. A collection may be arranged for
   * beauty; a warehouse must match the physical room or it is worse than no
   * warehouse, because someone will walk to the wrong shelf.
   */
  kind: string;
  /**
   * NULL for warehouses and for the generic catch-all room.
   */
  categorySlug?: string | null;
  name: string;
  /**
   * Public share handle. NULL until someone chooses to share.
   */
  publicSlug?: string | null;
  /**
   * 'private' | 'unlisted' | 'public'
   * 
   * Defaults CLOSED. A collection is the one surface in this product that
   * routinely contains things which are not for sale and were never meant to
   * be seen by anybody — that is most of what makes it a collection.
   */
  visibility: string;
  settings: SpatialSceneResponseDataSettings;
  /**
   * kind='shop': the store this showroom belongs to (0830). NULL = a legacy row of the default store.
   */
  storefrontId?: string | null;
  /**
   * 1147 kind='shop': a store's showrooms in order; 0 = its primary (one per store, the unique index below).
   */
  showroomPosition: number;
  /**
   * 1147 kind='shop': opt-in, stand every live item automatically. Off = only what is pinned shows.
   */
  autoIncludeInventory: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export function SpatialSceneResponseDataFromJSON(json: any): SpatialSceneResponseData {
  return SpatialSceneResponseDataFromJSONTyped(json, false);
}

export function SpatialSceneResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialSceneResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'kind': json['kind'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'name': json['name'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'visibility': json['visibility'],
    'settings': SpatialSceneResponseDataSettingsFromJSON(json['settings']),
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'showroomPosition': json['showroomPosition'],
    'autoIncludeInventory': json['autoIncludeInventory'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function SpatialSceneResponseDataToJSON(value?: SpatialSceneResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'kind': value.kind,
    'categorySlug': value.categorySlug,
    'name': value.name,
    'publicSlug': value.publicSlug,
    'visibility': value.visibility,
    'settings': SpatialSceneResponseDataSettingsToJSON(value.settings),
    'storefrontId': value.storefrontId,
    'showroomPosition': value.showroomPosition,
    'autoIncludeInventory': value.autoIncludeInventory,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

