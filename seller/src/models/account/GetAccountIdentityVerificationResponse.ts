import { exists, mapValues } from '../../runtime.ts';
import {
  GetAccountIdentityVerificationResponseData,
  GetAccountIdentityVerificationResponseDataFromJSON,
  GetAccountIdentityVerificationResponseDataFromJSONTyped,
  GetAccountIdentityVerificationResponseDataToJSON,
} from './GetAccountIdentityVerificationResponseData.ts';

export interface GetAccountIdentityVerificationResponse {
  data: GetAccountIdentityVerificationResponseData;
}

export function GetAccountIdentityVerificationResponseFromJSON(json: any): GetAccountIdentityVerificationResponse {
  return GetAccountIdentityVerificationResponseFromJSONTyped(json, false);
}

export function GetAccountIdentityVerificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountIdentityVerificationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAccountIdentityVerificationResponseDataFromJSON(json['data']),
  };
}

export function GetAccountIdentityVerificationResponseToJSON(value?: GetAccountIdentityVerificationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAccountIdentityVerificationResponseDataToJSON(value.data),
  };
}

