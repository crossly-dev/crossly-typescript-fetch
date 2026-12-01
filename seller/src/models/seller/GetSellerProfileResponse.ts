import { exists, mapValues } from '../../runtime.ts';
import {
  GetSellerProfileResponseData,
  GetSellerProfileResponseDataFromJSON,
  GetSellerProfileResponseDataFromJSONTyped,
  GetSellerProfileResponseDataToJSON,
} from './GetSellerProfileResponseData.ts';

export interface GetSellerProfileResponse {
  data: GetSellerProfileResponseData;
}

export function GetSellerProfileResponseFromJSON(json: any): GetSellerProfileResponse {
  return GetSellerProfileResponseFromJSONTyped(json, false);
}

export function GetSellerProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSellerProfileResponseDataFromJSON(json['data']),
  };
}

export function GetSellerProfileResponseToJSON(value?: GetSellerProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSellerProfileResponseDataToJSON(value.data),
  };
}

