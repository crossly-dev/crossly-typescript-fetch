import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlaceSellerResponseData,
  GetWorldPlaceSellerResponseDataFromJSON,
  GetWorldPlaceSellerResponseDataFromJSONTyped,
  GetWorldPlaceSellerResponseDataToJSON,
} from './GetWorldPlaceSellerResponseData.ts';

export interface GetWorldPlaceSellerResponse {
  data?: GetWorldPlaceSellerResponseData | null;
}

export function GetWorldPlaceSellerResponseFromJSON(json: any): GetWorldPlaceSellerResponse {
  return GetWorldPlaceSellerResponseFromJSONTyped(json, false);
}

export function GetWorldPlaceSellerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceSellerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetWorldPlaceSellerResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlaceSellerResponseToJSON(value?: GetWorldPlaceSellerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlaceSellerResponseDataToJSON(value.data),
  };
}

