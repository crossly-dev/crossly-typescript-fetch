import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAvatarEquipRequest {
  cosmeticId?: string;
  receiptId?: string;
  inventoryItemId?: string;
  slot?: CreateWorldAvatarEquipRequestSlotEnum;
}

export enum CreateWorldAvatarEquipRequestSlotEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}

export function CreateWorldAvatarEquipRequestFromJSON(json: any): CreateWorldAvatarEquipRequest {
  return CreateWorldAvatarEquipRequestFromJSONTyped(json, false);
}

export function CreateWorldAvatarEquipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
    'receiptId': !exists(json, 'receiptId') ? undefined : json['receiptId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'slot': !exists(json, 'slot') ? undefined : json['slot'],
  };
}

export function CreateWorldAvatarEquipRequestToJSON(value?: CreateWorldAvatarEquipRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cosmeticId': value.cosmeticId,
    'receiptId': value.receiptId,
    'inventoryItemId': value.inventoryItemId,
    'slot': value.slot,
  };
}

