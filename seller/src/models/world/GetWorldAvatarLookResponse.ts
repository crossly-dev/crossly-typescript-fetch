import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarLookResponseData,
  GetWorldAvatarLookResponseDataFromJSON,
  GetWorldAvatarLookResponseDataFromJSONTyped,
  GetWorldAvatarLookResponseDataToJSON,
} from './GetWorldAvatarLookResponseData.ts';

export interface GetWorldAvatarLookResponse {
  data: GetWorldAvatarLookResponseData;
}

export function GetWorldAvatarLookResponseFromJSON(json: any): GetWorldAvatarLookResponse {
  return GetWorldAvatarLookResponseFromJSONTyped(json, false);
}

export function GetWorldAvatarLookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldAvatarLookResponseDataFromJSON(json['data']),
  };
}

export function GetWorldAvatarLookResponseToJSON(value?: GetWorldAvatarLookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldAvatarLookResponseDataToJSON(value.data),
  };
}

