import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarBasicResponseDataColours,
  GetWorldAvatarBasicResponseDataColoursFromJSON,
  GetWorldAvatarBasicResponseDataColoursFromJSONTyped,
  GetWorldAvatarBasicResponseDataColoursToJSON,
} from './GetWorldAvatarBasicResponseDataColours.ts';
import {
  GetWorldAvatarBasicResponseDataDefault,
  GetWorldAvatarBasicResponseDataDefaultFromJSON,
  GetWorldAvatarBasicResponseDataDefaultFromJSONTyped,
  GetWorldAvatarBasicResponseDataDefaultToJSON,
} from './GetWorldAvatarBasicResponseDataDefault.ts';
import {
  GetWorldAvatarBasicResponseDataGarments,
  GetWorldAvatarBasicResponseDataGarmentsFromJSON,
  GetWorldAvatarBasicResponseDataGarmentsFromJSONTyped,
  GetWorldAvatarBasicResponseDataGarmentsToJSON,
} from './GetWorldAvatarBasicResponseDataGarments.ts';
import {
  GetWorldAvatarBasicResponseDataOptionalItem,
  GetWorldAvatarBasicResponseDataOptionalItemFromJSON,
  GetWorldAvatarBasicResponseDataOptionalItemFromJSONTyped,
  GetWorldAvatarBasicResponseDataOptionalItemToJSON,
} from './GetWorldAvatarBasicResponseDataOptionalItem.ts';
import {
  GetWorldAvatarBasicResponseDataWornSlot,
  GetWorldAvatarBasicResponseDataWornSlotFromJSON,
  GetWorldAvatarBasicResponseDataWornSlotFromJSONTyped,
  GetWorldAvatarBasicResponseDataWornSlotToJSON,
} from './GetWorldAvatarBasicResponseDataWornSlot.ts';

export interface GetWorldAvatarBasicResponseData {
  colours: Array<GetWorldAvatarBasicResponseDataColours>;
  garments: Array<GetWorldAvatarBasicResponseDataGarments>;
  slots: Array<string>;
  optional: Array<GetWorldAvatarBasicResponseDataOptionalItem>;
  wornSlot: GetWorldAvatarBasicResponseDataWornSlot;
  soles: { [key: string]: any; };
  noHat: string;
  _default: GetWorldAvatarBasicResponseDataDefault;
}

export function GetWorldAvatarBasicResponseDataFromJSON(json: any): GetWorldAvatarBasicResponseData {
  return GetWorldAvatarBasicResponseDataFromJSONTyped(json, false);
}

export function GetWorldAvatarBasicResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'colours': ((json['colours'] as Array<any>).map(GetWorldAvatarBasicResponseDataColoursFromJSON)),
    'garments': ((json['garments'] as Array<any>).map(GetWorldAvatarBasicResponseDataGarmentsFromJSON)),
    'slots': json['slots'],
    'optional': ((json['optional'] as Array<any>).map(GetWorldAvatarBasicResponseDataOptionalItemFromJSON)),
    'wornSlot': GetWorldAvatarBasicResponseDataWornSlotFromJSON(json['wornSlot']),
    'soles': json['soles'],
    'noHat': json['noHat'],
    '_default': GetWorldAvatarBasicResponseDataDefaultFromJSON(json['default']),
  };
}

export function GetWorldAvatarBasicResponseDataToJSON(value?: GetWorldAvatarBasicResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'colours': ((value.colours as Array<any>).map(GetWorldAvatarBasicResponseDataColoursToJSON)),
    'garments': ((value.garments as Array<any>).map(GetWorldAvatarBasicResponseDataGarmentsToJSON)),
    'slots': value.slots,
    'optional': ((value.optional as Array<any>).map(GetWorldAvatarBasicResponseDataOptionalItemToJSON)),
    'wornSlot': GetWorldAvatarBasicResponseDataWornSlotToJSON(value.wornSlot),
    'soles': value.soles,
    'noHat': value.noHat,
    'default': GetWorldAvatarBasicResponseDataDefaultToJSON(value._default),
  };
}

