import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAvatarIdentityResponseData,
  GetWorldAvatarIdentityResponseDataFromJSON,
  GetWorldAvatarIdentityResponseDataFromJSONTyped,
  GetWorldAvatarIdentityResponseDataToJSON,
} from './GetWorldAvatarIdentityResponseData.ts';

export interface GetWorldAvatarIdentityResponse {
  data: GetWorldAvatarIdentityResponseData;
}

export function GetWorldAvatarIdentityResponseFromJSON(json: any): GetWorldAvatarIdentityResponse {
  return GetWorldAvatarIdentityResponseFromJSONTyped(json, false);
}

export function GetWorldAvatarIdentityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarIdentityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldAvatarIdentityResponseDataFromJSON(json['data']),
  };
}

export function GetWorldAvatarIdentityResponseToJSON(value?: GetWorldAvatarIdentityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldAvatarIdentityResponseDataToJSON(value.data),
  };
}

