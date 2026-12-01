import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAvatarEquipResponseDataLoadout,
  CreateWorldAvatarEquipResponseDataLoadoutFromJSON,
  CreateWorldAvatarEquipResponseDataLoadoutFromJSONTyped,
  CreateWorldAvatarEquipResponseDataLoadoutToJSON,
} from './CreateWorldAvatarEquipResponseDataLoadout.ts';

export interface CreateWorldAvatarEquipResponseData {
  slot: string;
  loadout: CreateWorldAvatarEquipResponseDataLoadout;
}

export function CreateWorldAvatarEquipResponseDataFromJSON(json: any): CreateWorldAvatarEquipResponseData {
  return CreateWorldAvatarEquipResponseDataFromJSONTyped(json, false);
}

export function CreateWorldAvatarEquipResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
    'loadout': CreateWorldAvatarEquipResponseDataLoadoutFromJSON(json['loadout']),
  };
}

export function CreateWorldAvatarEquipResponseDataToJSON(value?: CreateWorldAvatarEquipResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
    'loadout': CreateWorldAvatarEquipResponseDataLoadoutToJSON(value.loadout),
  };
}

