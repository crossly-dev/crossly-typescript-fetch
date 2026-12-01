import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPolicyMeResponseData,
  GetWorldPolicyMeResponseDataFromJSON,
  GetWorldPolicyMeResponseDataFromJSONTyped,
  GetWorldPolicyMeResponseDataToJSON,
} from './GetWorldPolicyMeResponseData.ts';

export interface GetWorldPolicyMeResponse {
  data: GetWorldPolicyMeResponseData;
}

export function GetWorldPolicyMeResponseFromJSON(json: any): GetWorldPolicyMeResponse {
  return GetWorldPolicyMeResponseFromJSONTyped(json, false);
}

export function GetWorldPolicyMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPolicyMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPolicyMeResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPolicyMeResponseToJSON(value?: GetWorldPolicyMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPolicyMeResponseDataToJSON(value.data),
  };
}

