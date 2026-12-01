import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontBrandKitResponseData,
  GetStorefrontBrandKitResponseDataFromJSON,
  GetStorefrontBrandKitResponseDataFromJSONTyped,
  GetStorefrontBrandKitResponseDataToJSON,
} from './GetStorefrontBrandKitResponseData.ts';

export interface GetStorefrontBrandKitResponse {
  data: GetStorefrontBrandKitResponseData;
}

export function GetStorefrontBrandKitResponseFromJSON(json: any): GetStorefrontBrandKitResponse {
  return GetStorefrontBrandKitResponseFromJSONTyped(json, false);
}

export function GetStorefrontBrandKitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontBrandKitResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontBrandKitResponseToJSON(value?: GetStorefrontBrandKitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontBrandKitResponseDataToJSON(value.data),
  };
}

