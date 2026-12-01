import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAvatarEquipResponseDataLoadout,
  CreateWorldAvatarEquipResponseDataLoadoutFromJSON,
  CreateWorldAvatarEquipResponseDataLoadoutFromJSONTyped,
  CreateWorldAvatarEquipResponseDataLoadoutToJSON,
} from './CreateWorldAvatarEquipResponseDataLoadout.ts';

export interface CreateWorldAvatarUnequipResponseData {
  slot: string;
  removed: boolean;
  loadout: CreateWorldAvatarEquipResponseDataLoadout;
}

export function CreateWorldAvatarUnequipResponseDataFromJSON(json: any): CreateWorldAvatarUnequipResponseData {
  return CreateWorldAvatarUnequipResponseDataFromJSONTyped(json, false);
}

export function CreateWorldAvatarUnequipResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarUnequipResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
    'removed': json['removed'],
    'loadout': CreateWorldAvatarEquipResponseDataLoadoutFromJSON(json['loadout']),
  };
}

export function CreateWorldAvatarUnequipResponseDataToJSON(value?: CreateWorldAvatarUnequipResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
    'removed': value.removed,
    'loadout': CreateWorldAvatarEquipResponseDataLoadoutToJSON(value.loadout),
  };
}

