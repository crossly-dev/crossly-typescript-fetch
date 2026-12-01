import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponseRoomFloor,
  GetHomeResponseRoomFloorFromJSON,
  GetHomeResponseRoomFloorFromJSONTyped,
  GetHomeResponseRoomFloorToJSON,
} from './GetHomeResponseRoomFloor.ts';

export interface GetHomeResponseRoom {
  floor: GetHomeResponseRoomFloor;
  ceiling: number;
  /**
   * Where you arrive (by the door, front wall), and what you look at.
   */
  spawn: Array<number>;
  target: Array<number>;
  /**
   * Kept clear of furniture so nobody arrives inside a sofa.
   */
  doorClear: number;
}

export function GetHomeResponseRoomFromJSON(json: any): GetHomeResponseRoom {
  return GetHomeResponseRoomFromJSONTyped(json, false);
}

export function GetHomeResponseRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseRoom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'floor': GetHomeResponseRoomFloorFromJSON(json['floor']),
    'ceiling': json['ceiling'],
    'spawn': json['spawn'],
    'target': json['target'],
    'doorClear': json['doorClear'],
  };
}

export function GetHomeResponseRoomToJSON(value?: GetHomeResponseRoom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'floor': GetHomeResponseRoomFloorToJSON(value.floor),
    'ceiling': value.ceiling,
    'spawn': value.spawn,
    'target': value.target,
    'doorClear': value.doorClear,
  };
}

