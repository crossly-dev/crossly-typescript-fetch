import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontProfileResponseDataProfile,
  GetStorefrontProfileResponseDataProfileFromJSON,
  GetStorefrontProfileResponseDataProfileFromJSONTyped,
  GetStorefrontProfileResponseDataProfileToJSON,
} from './GetStorefrontProfileResponseDataProfile.ts';

export interface GetStorefrontProfileResponseData {
  profile: GetStorefrontProfileResponseDataProfile;
}

export function GetStorefrontProfileResponseDataFromJSON(json: any): GetStorefrontProfileResponseData {
  return GetStorefrontProfileResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'profile': GetStorefrontProfileResponseDataProfileFromJSON(json['profile']),
  };
}

export function GetStorefrontProfileResponseDataToJSON(value?: GetStorefrontProfileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'profile': GetStorefrontProfileResponseDataProfileToJSON(value.profile),
  };
}

