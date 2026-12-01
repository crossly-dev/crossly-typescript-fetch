import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialStaffingItem {
  wagePaidThrough?: string | null;
  sceneId: string;
  name: string;
  kind: string;
  wageWeeklyCents?: number | null;
}

export function ListSpatialStaffingItemFromJSON(json: any): ListSpatialStaffingItem {
  return ListSpatialStaffingItemFromJSONTyped(json, false);
}

export function ListSpatialStaffingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialStaffingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wagePaidThrough': !exists(json, 'wagePaidThrough') ? undefined : json['wagePaidThrough'],
    'sceneId': json['sceneId'],
    'name': json['name'],
    'kind': json['kind'],
    'wageWeeklyCents': !exists(json, 'wageWeeklyCents') ? undefined : json['wageWeeklyCents'],
  };
}

export function ListSpatialStaffingItemToJSON(value?: ListSpatialStaffingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wagePaidThrough': value.wagePaidThrough,
    'sceneId': value.sceneId,
    'name': value.name,
    'kind': value.kind,
    'wageWeeklyCents': value.wageWeeklyCents,
  };
}

