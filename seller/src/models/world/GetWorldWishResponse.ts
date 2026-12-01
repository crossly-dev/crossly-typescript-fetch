import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWishResponseData,
  GetWorldWishResponseDataFromJSON,
  GetWorldWishResponseDataFromJSONTyped,
  GetWorldWishResponseDataToJSON,
} from './GetWorldWishResponseData.ts';

export interface GetWorldWishResponse {
  data: GetWorldWishResponseData;
}

export function GetWorldWishResponseFromJSON(json: any): GetWorldWishResponse {
  return GetWorldWishResponseFromJSONTyped(json, false);
}

export function GetWorldWishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldWishResponseDataFromJSON(json['data']),
  };
}

export function GetWorldWishResponseToJSON(value?: GetWorldWishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldWishResponseDataToJSON(value.data),
  };
}

