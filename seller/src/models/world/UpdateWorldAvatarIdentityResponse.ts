import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldAvatarIdentityResponseData,
  UpdateWorldAvatarIdentityResponseDataFromJSON,
  UpdateWorldAvatarIdentityResponseDataFromJSONTyped,
  UpdateWorldAvatarIdentityResponseDataToJSON,
} from './UpdateWorldAvatarIdentityResponseData.ts';

export interface UpdateWorldAvatarIdentityResponse {
  data: UpdateWorldAvatarIdentityResponseData;
}

export function UpdateWorldAvatarIdentityResponseFromJSON(json: any): UpdateWorldAvatarIdentityResponse {
  return UpdateWorldAvatarIdentityResponseFromJSONTyped(json, false);
}

export function UpdateWorldAvatarIdentityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarIdentityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldAvatarIdentityResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldAvatarIdentityResponseToJSON(value?: UpdateWorldAvatarIdentityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldAvatarIdentityResponseDataToJSON(value.data),
  };
}

