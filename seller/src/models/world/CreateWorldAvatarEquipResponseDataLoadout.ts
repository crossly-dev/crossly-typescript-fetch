import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAvatarEquipResponseDataLoadoutSlotsItem,
  CreateWorldAvatarEquipResponseDataLoadoutSlotsItemFromJSON,
  CreateWorldAvatarEquipResponseDataLoadoutSlotsItemFromJSONTyped,
  CreateWorldAvatarEquipResponseDataLoadoutSlotsItemToJSON,
} from './CreateWorldAvatarEquipResponseDataLoadoutSlotsItem.ts';
import {
  CreateWorldAvatarEquipResponseDataLoadoutWorn,
  CreateWorldAvatarEquipResponseDataLoadoutWornFromJSON,
  CreateWorldAvatarEquipResponseDataLoadoutWornFromJSONTyped,
  CreateWorldAvatarEquipResponseDataLoadoutWornToJSON,
} from './CreateWorldAvatarEquipResponseDataLoadoutWorn.ts';

export interface CreateWorldAvatarEquipResponseDataLoadout {
  rigKey: string;
  /**
   * The slots this rig has, so a caller can render empty ones.
   */
  slots: Array<CreateWorldAvatarEquipResponseDataLoadoutSlotsItem>;
  worn: Array<CreateWorldAvatarEquipResponseDataLoadoutWorn>;
}

export function CreateWorldAvatarEquipResponseDataLoadoutFromJSON(json: any): CreateWorldAvatarEquipResponseDataLoadout {
  return CreateWorldAvatarEquipResponseDataLoadoutFromJSONTyped(json, false);
}

export function CreateWorldAvatarEquipResponseDataLoadoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipResponseDataLoadout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rigKey': json['rigKey'],
    'slots': ((json['slots'] as Array<any>).map(CreateWorldAvatarEquipResponseDataLoadoutSlotsItemFromJSON)),
    'worn': ((json['worn'] as Array<any>).map(CreateWorldAvatarEquipResponseDataLoadoutWornFromJSON)),
  };
}

export function CreateWorldAvatarEquipResponseDataLoadoutToJSON(value?: CreateWorldAvatarEquipResponseDataLoadout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rigKey': value.rigKey,
    'slots': ((value.slots as Array<any>).map(CreateWorldAvatarEquipResponseDataLoadoutSlotsItemToJSON)),
    'worn': ((value.worn as Array<any>).map(CreateWorldAvatarEquipResponseDataLoadoutWornToJSON)),
  };
}

