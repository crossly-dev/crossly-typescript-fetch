import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialAddressResponseData,
  GetSpatialAddressResponseDataFromJSON,
  GetSpatialAddressResponseDataFromJSONTyped,
  GetSpatialAddressResponseDataToJSON,
} from './GetSpatialAddressResponseData.ts';

export interface GetSpatialAddressResponse {
  data: GetSpatialAddressResponseData;
}

export function GetSpatialAddressResponseFromJSON(json: any): GetSpatialAddressResponse {
  return GetSpatialAddressResponseFromJSONTyped(json, false);
}

export function GetSpatialAddressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAddressResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialAddressResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialAddressResponseToJSON(value?: GetSpatialAddressResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialAddressResponseDataToJSON(value.data),
  };
}

