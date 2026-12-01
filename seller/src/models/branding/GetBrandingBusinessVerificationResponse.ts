import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandingBusinessVerificationResponseData,
  GetBrandingBusinessVerificationResponseDataFromJSON,
  GetBrandingBusinessVerificationResponseDataFromJSONTyped,
  GetBrandingBusinessVerificationResponseDataToJSON,
} from './GetBrandingBusinessVerificationResponseData.ts';

export interface GetBrandingBusinessVerificationResponse {
  data: GetBrandingBusinessVerificationResponseData;
}

export function GetBrandingBusinessVerificationResponseFromJSON(json: any): GetBrandingBusinessVerificationResponse {
  return GetBrandingBusinessVerificationResponseFromJSONTyped(json, false);
}

export function GetBrandingBusinessVerificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBusinessVerificationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBrandingBusinessVerificationResponseDataFromJSON(json['data']),
  };
}

export function GetBrandingBusinessVerificationResponseToJSON(value?: GetBrandingBusinessVerificationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBrandingBusinessVerificationResponseDataToJSON(value.data),
  };
}

