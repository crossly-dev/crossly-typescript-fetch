import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoreCreditPolicyResponseData,
  GetStoreCreditPolicyResponseDataFromJSON,
  GetStoreCreditPolicyResponseDataFromJSONTyped,
  GetStoreCreditPolicyResponseDataToJSON,
} from './GetStoreCreditPolicyResponseData.ts';

export interface GetStoreCreditPolicyResponse {
  data: GetStoreCreditPolicyResponseData;
}

export function GetStoreCreditPolicyResponseFromJSON(json: any): GetStoreCreditPolicyResponse {
  return GetStoreCreditPolicyResponseFromJSONTyped(json, false);
}

export function GetStoreCreditPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditPolicyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStoreCreditPolicyResponseDataFromJSON(json['data']),
  };
}

export function GetStoreCreditPolicyResponseToJSON(value?: GetStoreCreditPolicyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStoreCreditPolicyResponseDataToJSON(value.data),
  };
}

