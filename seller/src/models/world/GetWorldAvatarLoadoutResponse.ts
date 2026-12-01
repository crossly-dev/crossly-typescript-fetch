import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarLoadoutResponseData,
  GetWorldAvatarLoadoutResponseDataFromJSON,
  GetWorldAvatarLoadoutResponseDataFromJSONTyped,
  GetWorldAvatarLoadoutResponseDataToJSON,
} from './GetWorldAvatarLoadoutResponseData.ts';

export interface GetWorldAvatarLoadoutResponse {
  data: GetWorldAvatarLoadoutResponseData;
}

export function GetWorldAvatarLoadoutResponseFromJSON(json: any): GetWorldAvatarLoadoutResponse {
  return GetWorldAvatarLoadoutResponseFromJSONTyped(json, false);
}

export function GetWorldAvatarLoadoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldAvatarLoadoutResponseDataFromJSON(json['data']),
  };
}

export function GetWorldAvatarLoadoutResponseToJSON(value?: GetWorldAvatarLoadoutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldAvatarLoadoutResponseDataToJSON(value.data),
  };
}

