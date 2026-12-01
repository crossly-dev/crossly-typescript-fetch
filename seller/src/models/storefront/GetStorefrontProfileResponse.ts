import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontProfileResponseData,
  GetStorefrontProfileResponseDataFromJSON,
  GetStorefrontProfileResponseDataFromJSONTyped,
  GetStorefrontProfileResponseDataToJSON,
} from './GetStorefrontProfileResponseData.ts';

export interface GetStorefrontProfileResponse {
  data: GetStorefrontProfileResponseData;
}

export function GetStorefrontProfileResponseFromJSON(json: any): GetStorefrontProfileResponse {
  return GetStorefrontProfileResponseFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontProfileResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontProfileResponseToJSON(value?: GetStorefrontProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontProfileResponseDataToJSON(value.data),
  };
}

