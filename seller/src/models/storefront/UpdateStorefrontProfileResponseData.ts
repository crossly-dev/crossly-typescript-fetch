import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontProfileResponseDataProfile,
  UpdateStorefrontProfileResponseDataProfileFromJSON,
  UpdateStorefrontProfileResponseDataProfileFromJSONTyped,
  UpdateStorefrontProfileResponseDataProfileToJSON,
} from './UpdateStorefrontProfileResponseDataProfile.ts';

export interface UpdateStorefrontProfileResponseData {
  profile: UpdateStorefrontProfileResponseDataProfile;
}

export function UpdateStorefrontProfileResponseDataFromJSON(json: any): UpdateStorefrontProfileResponseData {
  return UpdateStorefrontProfileResponseDataFromJSONTyped(json, false);
}

export function UpdateStorefrontProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontProfileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'profile': UpdateStorefrontProfileResponseDataProfileFromJSON(json['profile']),
  };
}

export function UpdateStorefrontProfileResponseDataToJSON(value?: UpdateStorefrontProfileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'profile': UpdateStorefrontProfileResponseDataProfileToJSON(value.profile),
  };
}

