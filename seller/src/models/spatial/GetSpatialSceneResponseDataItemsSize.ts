import { exists, mapValues } from '../../runtime.ts';
/**
 * Real dimensions when the catalog knows them. Else the profile default.
 */
export interface GetSpatialSceneResponseDataItemsSize {
  x: number;
  y: number;
  z: number;
}

export function GetSpatialSceneResponseDataItemsSizeFromJSON(json: any): GetSpatialSceneResponseDataItemsSize {
  return GetSpatialSceneResponseDataItemsSizeFromJSONTyped(json, false);
}

export function GetSpatialSceneResponseDataItemsSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponseDataItemsSize {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'x': json['x'],
    'y': json['y'],
    'z': json['z'],
  };
}

export function GetSpatialSceneResponseDataItemsSizeToJSON(value?: GetSpatialSceneResponseDataItemsSize | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'x': value.x,
    'y': value.y,
    'z': value.z,
  };
}

