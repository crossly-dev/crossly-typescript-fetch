import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldAvatarLookResponseDataLook,
  UpdateWorldAvatarLookResponseDataLookFromJSON,
  UpdateWorldAvatarLookResponseDataLookFromJSONTyped,
  UpdateWorldAvatarLookResponseDataLookToJSON,
} from './UpdateWorldAvatarLookResponseDataLook.ts';

export interface UpdateWorldAvatarLookResponseData {
  look: UpdateWorldAvatarLookResponseDataLook;
}

export function UpdateWorldAvatarLookResponseDataFromJSON(json: any): UpdateWorldAvatarLookResponseData {
  return UpdateWorldAvatarLookResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldAvatarLookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarLookResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'look': UpdateWorldAvatarLookResponseDataLookFromJSON(json['look']),
  };
}

export function UpdateWorldAvatarLookResponseDataToJSON(value?: UpdateWorldAvatarLookResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'look': UpdateWorldAvatarLookResponseDataLookToJSON(value.look),
  };
}

