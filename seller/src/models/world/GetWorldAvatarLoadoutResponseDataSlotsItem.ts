export enum GetWorldAvatarLoadoutResponseDataSlotsItem {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}

export function GetWorldAvatarLoadoutResponseDataSlotsItemFromJSON(json: any): GetWorldAvatarLoadoutResponseDataSlotsItem {
  return GetWorldAvatarLoadoutResponseDataSlotsItemFromJSONTyped(json, false);
}

export function GetWorldAvatarLoadoutResponseDataSlotsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponseDataSlotsItem {
  return json as GetWorldAvatarLoadoutResponseDataSlotsItem;
}

export function GetWorldAvatarLoadoutResponseDataSlotsItemToJSON(value?: GetWorldAvatarLoadoutResponseDataSlotsItem | null): any {
  return value as any;
}

