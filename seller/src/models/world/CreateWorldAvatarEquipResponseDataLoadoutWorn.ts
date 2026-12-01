import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAvatarEquipResponseDataLoadoutWorn {
  slot: CreateWorldAvatarEquipResponseDataLoadoutWornSlotEnum;
  kind: CreateWorldAvatarEquipResponseDataLoadoutWornKindEnum;
  equippedAt: string;
  cosmetic?: { [key: string]: any; } | null;
  item?: { [key: string]: any; } | null;
  /**
   * NULL for a cosmetic. See the module docblock — "not a purchase
   * claim" and "an unproven purchase claim" are different answers.
   */
  mark?: { [key: string]: any; } | null;
}

export enum CreateWorldAvatarEquipResponseDataLoadoutWornSlotEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}/**
*/
export enum CreateWorldAvatarEquipResponseDataLoadoutWornKindEnum {
  Item = 'item',
  Cosmetic = 'cosmetic'
}

export function CreateWorldAvatarEquipResponseDataLoadoutWornFromJSON(json: any): CreateWorldAvatarEquipResponseDataLoadoutWorn {
  return CreateWorldAvatarEquipResponseDataLoadoutWornFromJSONTyped(json, false);
}

export function CreateWorldAvatarEquipResponseDataLoadoutWornFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipResponseDataLoadoutWorn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
    'kind': json['kind'],
    'equippedAt': json['equippedAt'],
    'cosmetic': !exists(json, 'cosmetic') ? undefined : json['cosmetic'],
    'item': !exists(json, 'item') ? undefined : json['item'],
    'mark': !exists(json, 'mark') ? undefined : json['mark'],
  };
}

export function CreateWorldAvatarEquipResponseDataLoadoutWornToJSON(value?: CreateWorldAvatarEquipResponseDataLoadoutWorn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
    'kind': value.kind,
    'equippedAt': value.equippedAt,
    'cosmetic': value.cosmetic,
    'item': value.item,
    'mark': value.mark,
  };
}

