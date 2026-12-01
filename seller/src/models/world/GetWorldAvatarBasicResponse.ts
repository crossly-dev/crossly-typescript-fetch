import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarBasicResponseData,
  GetWorldAvatarBasicResponseDataFromJSON,
  GetWorldAvatarBasicResponseDataFromJSONTyped,
  GetWorldAvatarBasicResponseDataToJSON,
} from './GetWorldAvatarBasicResponseData.ts';

export interface GetWorldAvatarBasicResponse {
  data: GetWorldAvatarBasicResponseData;
}

export function GetWorldAvatarBasicResponseFromJSON(json: any): GetWorldAvatarBasicResponse {
  return GetWorldAvatarBasicResponseFromJSONTyped(json, false);
}

export function GetWorldAvatarBasicResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldAvatarBasicResponseDataFromJSON(json['data']),
  };
}

export function GetWorldAvatarBasicResponseToJSON(value?: GetWorldAvatarBasicResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldAvatarBasicResponseDataToJSON(value.data),
  };
}

