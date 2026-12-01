import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialScenesItem {
  id: string;
  kind: string;
  name: string;
  categorySlug?: string | null;
  visibility: string;
  publicSlug?: string | null;
  updatedAt: Date;
}

export function ListSpatialScenesItemFromJSON(json: any): ListSpatialScenesItem {
  return ListSpatialScenesItemFromJSONTyped(json, false);
}

export function ListSpatialScenesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialScenesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'name': json['name'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'visibility': json['visibility'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function ListSpatialScenesItemToJSON(value?: ListSpatialScenesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'name': value.name,
    'categorySlug': value.categorySlug,
    'visibility': value.visibility,
    'publicSlug': value.publicSlug,
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

