import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAvatarUnequipRequest {
  slot: CreateWorldAvatarUnequipRequestSlotEnum;
}

export enum CreateWorldAvatarUnequipRequestSlotEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}

export function CreateWorldAvatarUnequipRequestFromJSON(json: any): CreateWorldAvatarUnequipRequest {
  return CreateWorldAvatarUnequipRequestFromJSONTyped(json, false);
}

export function CreateWorldAvatarUnequipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarUnequipRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
  };
}

export function CreateWorldAvatarUnequipRequestToJSON(value?: CreateWorldAvatarUnequipRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
  };
}

