import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontProfileResponseData,
  UpdateStorefrontProfileResponseDataFromJSON,
  UpdateStorefrontProfileResponseDataFromJSONTyped,
  UpdateStorefrontProfileResponseDataToJSON,
} from './UpdateStorefrontProfileResponseData.ts';

export interface UpdateStorefrontProfileResponse {
  data: UpdateStorefrontProfileResponseData;
}

export function UpdateStorefrontProfileResponseFromJSON(json: any): UpdateStorefrontProfileResponse {
  return UpdateStorefrontProfileResponseFromJSONTyped(json, false);
}

export function UpdateStorefrontProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateStorefrontProfileResponseDataFromJSON(json['data']),
  };
}

export function UpdateStorefrontProfileResponseToJSON(value?: UpdateStorefrontProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateStorefrontProfileResponseDataToJSON(value.data),
  };
}

