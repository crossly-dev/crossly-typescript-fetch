import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontShippingResponseData,
  GetStorefrontShippingResponseDataFromJSON,
  GetStorefrontShippingResponseDataFromJSONTyped,
  GetStorefrontShippingResponseDataToJSON,
} from './GetStorefrontShippingResponseData.ts';

export interface GetStorefrontShippingResponse {
  data: GetStorefrontShippingResponseData;
}

export function GetStorefrontShippingResponseFromJSON(json: any): GetStorefrontShippingResponse {
  return GetStorefrontShippingResponseFromJSONTyped(json, false);
}

export function GetStorefrontShippingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontShippingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontShippingResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontShippingResponseToJSON(value?: GetStorefrontShippingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontShippingResponseDataToJSON(value.data),
  };
}

