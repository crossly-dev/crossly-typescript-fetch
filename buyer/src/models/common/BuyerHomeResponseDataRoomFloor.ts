import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataRoomFloor {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export function BuyerHomeResponseDataRoomFloorFromJSON(json: any): BuyerHomeResponseDataRoomFloor {
  return BuyerHomeResponseDataRoomFloorFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataRoomFloorFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataRoomFloor {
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

export function BuyerHomeResponseDataRoomFloorToJSON(value?: BuyerHomeResponseDataRoomFloor | null): any {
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

