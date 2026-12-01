export enum CreateWorldAvatarEquipResponseDataLoadoutSlotsItem {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}

export function CreateWorldAvatarEquipResponseDataLoadoutSlotsItemFromJSON(json: any): CreateWorldAvatarEquipResponseDataLoadoutSlotsItem {
  return CreateWorldAvatarEquipResponseDataLoadoutSlotsItemFromJSONTyped(json, false);
}

export function CreateWorldAvatarEquipResponseDataLoadoutSlotsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipResponseDataLoadoutSlotsItem {
  return json as CreateWorldAvatarEquipResponseDataLoadoutSlotsItem;
}

export function CreateWorldAvatarEquipResponseDataLoadoutSlotsItemToJSON(value?: CreateWorldAvatarEquipResponseDataLoadoutSlotsItem | null): any {
  return value as any;
}

