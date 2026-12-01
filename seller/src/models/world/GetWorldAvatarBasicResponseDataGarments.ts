import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAvatarBasicResponseDataGarments {
  key: string;
  label: string;
  /**
   * The kit mesh it is drawn with -- the same rigged garment a listing of one wears.
   */
  model: string;
  slot: GetWorldAvatarBasicResponseDataGarmentsSlotEnum;
  /**
   * The colourways it comes in, first is its default.
   */
  colours: Array<string>;
}

export enum GetWorldAvatarBasicResponseDataGarmentsSlotEnum {
  Top = 'top',
  Bottom = 'bottom',
  Shoes = 'shoes',
  Outer = 'outer',
  Hat = 'hat'
}

export function GetWorldAvatarBasicResponseDataGarmentsFromJSON(json: any): GetWorldAvatarBasicResponseDataGarments {
  return GetWorldAvatarBasicResponseDataGarmentsFromJSONTyped(json, false);
}

export function GetWorldAvatarBasicResponseDataGarmentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponseDataGarments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'model': json['model'],
    'slot': json['slot'],
    'colours': json['colours'],
  };
}

export function GetWorldAvatarBasicResponseDataGarmentsToJSON(value?: GetWorldAvatarBasicResponseDataGarments | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'model': value.model,
    'slot': value.slot,
    'colours': value.colours,
  };
}

