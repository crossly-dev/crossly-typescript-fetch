import { exists, mapValues } from '../../runtime.ts';
export interface GetHomeResponseRoomFloor {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export function GetHomeResponseRoomFloorFromJSON(json: any): GetHomeResponseRoomFloor {
  return GetHomeResponseRoomFloorFromJSONTyped(json, false);
}

export function GetHomeResponseRoomFloorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseRoomFloor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minX': json['minX'],
    'maxX': json['maxX'],
    'minZ': json['minZ'],
    'maxZ': json['maxZ'],
  };
}

export function GetHomeResponseRoomFloorToJSON(value?: GetHomeResponseRoomFloor | null): any {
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
  };
}

