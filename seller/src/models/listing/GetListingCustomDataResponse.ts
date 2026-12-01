import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingCustomDataResponseData,
  GetListingCustomDataResponseDataFromJSON,
  GetListingCustomDataResponseDataFromJSONTyped,
  GetListingCustomDataResponseDataToJSON,
} from './GetListingCustomDataResponseData.ts';

export interface GetListingCustomDataResponse {
  data: GetListingCustomDataResponseData;
}

export function GetListingCustomDataResponseFromJSON(json: any): GetListingCustomDataResponse {
  return GetListingCustomDataResponseFromJSONTyped(json, false);
}

export function GetListingCustomDataResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCustomDataResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetListingCustomDataResponseDataFromJSON(json['data']),
  };
}

export function GetListingCustomDataResponseToJSON(value?: GetListingCustomDataResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetListingCustomDataResponseDataToJSON(value.data),
  };
}

