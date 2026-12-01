import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialSceneWarehouseResponseDataZonesSize {
  x: number;
  z: number;
}

export function GetSpatialSceneWarehouseResponseDataZonesSizeFromJSON(json: any): GetSpatialSceneWarehouseResponseDataZonesSize {
  return GetSpatialSceneWarehouseResponseDataZonesSizeFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataZonesSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataZonesSize {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'x': json['x'],
    'z': json['z'],
  };
}

export function GetSpatialSceneWarehouseResponseDataZonesSizeToJSON(value?: GetSpatialSceneWarehouseResponseDataZonesSize | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'x': value.x,
    'z': value.z,
  };
}

