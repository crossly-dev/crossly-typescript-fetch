import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarLookResponseDataLook,
  GetWorldAvatarLookResponseDataLookFromJSON,
  GetWorldAvatarLookResponseDataLookFromJSONTyped,
  GetWorldAvatarLookResponseDataLookToJSON,
} from './GetWorldAvatarLookResponseDataLook.ts';

export interface GetWorldAvatarLookResponseData {
  look?: GetWorldAvatarLookResponseDataLook | null;
}

export function GetWorldAvatarLookResponseDataFromJSON(json: any): GetWorldAvatarLookResponseData {
  return GetWorldAvatarLookResponseDataFromJSONTyped(json, false);
}

export function GetWorldAvatarLookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLookResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'look': !exists(json, 'look') ? undefined : GetWorldAvatarLookResponseDataLookFromJSON(json['look']),
  };
}

export function GetWorldAvatarLookResponseDataToJSON(value?: GetWorldAvatarLookResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'look': GetWorldAvatarLookResponseDataLookToJSON(value.look),
  };
}

