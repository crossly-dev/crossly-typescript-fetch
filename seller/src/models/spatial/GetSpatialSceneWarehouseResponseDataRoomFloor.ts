import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialSceneWarehouseResponseDataRoomFloor {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  y: number;
}

export function GetSpatialSceneWarehouseResponseDataRoomFloorFromJSON(json: any): GetSpatialSceneWarehouseResponseDataRoomFloor {
  return GetSpatialSceneWarehouseResponseDataRoomFloorFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataRoomFloorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataRoomFloor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minX': json['minX'],
    'maxX': json['maxX'],
    'minZ': json['minZ'],
    'maxZ': json['maxZ'],
    'y': json['y'],
  };
}

export function GetSpatialSceneWarehouseResponseDataRoomFloorToJSON(value?: GetSpatialSceneWarehouseResponseDataRoomFloor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minX': value.minX,
    'maxX': value.maxX,
    'minZ': value.minZ,
    'maxZ': value.maxZ,
    'y': value.y,
  };
}

