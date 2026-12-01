import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontMerchResponseData,
  GetStorefrontMerchResponseDataFromJSON,
  GetStorefrontMerchResponseDataFromJSONTyped,
  GetStorefrontMerchResponseDataToJSON,
} from './GetStorefrontMerchResponseData.ts';

export interface GetStorefrontMerchResponse {
  data: GetStorefrontMerchResponseData;
}

export function GetStorefrontMerchResponseFromJSON(json: any): GetStorefrontMerchResponse {
  return GetStorefrontMerchResponseFromJSONTyped(json, false);
}

export function GetStorefrontMerchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontMerchResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontMerchResponseToJSON(value?: GetStorefrontMerchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontMerchResponseDataToJSON(value.data),
  };
}

