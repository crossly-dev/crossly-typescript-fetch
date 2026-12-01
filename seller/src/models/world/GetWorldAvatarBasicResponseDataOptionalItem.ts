export enum GetWorldAvatarBasicResponseDataOptionalItem {
  Top = 'top',
  Bottom = 'bottom',
  Shoes = 'shoes',
  Outer = 'outer',
  Hat = 'hat'
}

export function GetWorldAvatarBasicResponseDataOptionalItemFromJSON(json: any): GetWorldAvatarBasicResponseDataOptionalItem {
  return GetWorldAvatarBasicResponseDataOptionalItemFromJSONTyped(json, false);
}

export function GetWorldAvatarBasicResponseDataOptionalItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponseDataOptionalItem {
  return json as GetWorldAvatarBasicResponseDataOptionalItem;
}

export function GetWorldAvatarBasicResponseDataOptionalItemToJSON(value?: GetWorldAvatarBasicResponseDataOptionalItem | null): any {
  return value as any;
}

