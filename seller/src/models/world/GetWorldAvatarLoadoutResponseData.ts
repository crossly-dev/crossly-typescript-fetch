import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarLoadoutResponseDataSlotsItem,
  GetWorldAvatarLoadoutResponseDataSlotsItemFromJSON,
  GetWorldAvatarLoadoutResponseDataSlotsItemFromJSONTyped,
  GetWorldAvatarLoadoutResponseDataSlotsItemToJSON,
} from './GetWorldAvatarLoadoutResponseDataSlotsItem.ts';
import {
  GetWorldAvatarLoadoutResponseDataWorn,
  GetWorldAvatarLoadoutResponseDataWornFromJSON,
  GetWorldAvatarLoadoutResponseDataWornFromJSONTyped,
  GetWorldAvatarLoadoutResponseDataWornToJSON,
} from './GetWorldAvatarLoadoutResponseDataWorn.ts';

export interface GetWorldAvatarLoadoutResponseData {
  rigKey: string;
  /**
   * The slots this rig has, so a caller can render empty ones.
   */
  slots: Array<GetWorldAvatarLoadoutResponseDataSlotsItem>;
  worn: Array<GetWorldAvatarLoadoutResponseDataWorn>;
}

export function GetWorldAvatarLoadoutResponseDataFromJSON(json: any): GetWorldAvatarLoadoutResponseData {
  return GetWorldAvatarLoadoutResponseDataFromJSONTyped(json, false);
}

export function GetWorldAvatarLoadoutResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rigKey': json['rigKey'],
    'slots': ((json['slots'] as Array<any>).map(GetWorldAvatarLoadoutResponseDataSlotsItemFromJSON)),
    'worn': ((json['worn'] as Array<any>).map(GetWorldAvatarLoadoutResponseDataWornFromJSON)),
  };
}

export function GetWorldAvatarLoadoutResponseDataToJSON(value?: GetWorldAvatarLoadoutResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rigKey': value.rigKey,
    'slots': ((value.slots as Array<any>).map(GetWorldAvatarLoadoutResponseDataSlotsItemToJSON)),
    'worn': ((value.worn as Array<any>).map(GetWorldAvatarLoadoutResponseDataWornToJSON)),
  };
}

