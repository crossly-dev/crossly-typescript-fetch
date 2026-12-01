import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalPolicyResponseData,
  GetRentalPolicyResponseDataFromJSON,
  GetRentalPolicyResponseDataFromJSONTyped,
  GetRentalPolicyResponseDataToJSON,
} from './GetRentalPolicyResponseData.ts';

export interface GetRentalPolicyResponse {
  data?: GetRentalPolicyResponseData | null;
}

export function GetRentalPolicyResponseFromJSON(json: any): GetRentalPolicyResponse {
  return GetRentalPolicyResponseFromJSONTyped(json, false);
}

export function GetRentalPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetRentalPolicyResponseDataFromJSON(json['data']),
  };
}

export function GetRentalPolicyResponseToJSON(value?: GetRentalPolicyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetRentalPolicyResponseDataToJSON(value.data),
  };
}

