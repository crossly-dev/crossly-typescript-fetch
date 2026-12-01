import { exists, mapValues } from '../../runtime.ts';
import {
  GetPayoutIdentityResponseData,
  GetPayoutIdentityResponseDataFromJSON,
  GetPayoutIdentityResponseDataFromJSONTyped,
  GetPayoutIdentityResponseDataToJSON,
} from './GetPayoutIdentityResponseData.ts';

export interface GetPayoutIdentityResponse {
  data: GetPayoutIdentityResponseData;
}

export function GetPayoutIdentityResponseFromJSON(json: any): GetPayoutIdentityResponse {
  return GetPayoutIdentityResponseFromJSONTyped(json, false);
}

export function GetPayoutIdentityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutIdentityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPayoutIdentityResponseDataFromJSON(json['data']),
  };
}

export function GetPayoutIdentityResponseToJSON(value?: GetPayoutIdentityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPayoutIdentityResponseDataToJSON(value.data),
  };
}

