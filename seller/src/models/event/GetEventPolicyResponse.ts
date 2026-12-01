import { exists, mapValues } from '../../runtime.ts';
import {
  GetEventPolicyResponseData,
  GetEventPolicyResponseDataFromJSON,
  GetEventPolicyResponseDataFromJSONTyped,
  GetEventPolicyResponseDataToJSON,
} from './GetEventPolicyResponseData.ts';

export interface GetEventPolicyResponse {
  data: GetEventPolicyResponseData;
}

export function GetEventPolicyResponseFromJSON(json: any): GetEventPolicyResponse {
  return GetEventPolicyResponseFromJSONTyped(json, false);
}

export function GetEventPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventPolicyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetEventPolicyResponseDataFromJSON(json['data']),
  };
}

export function GetEventPolicyResponseToJSON(value?: GetEventPolicyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetEventPolicyResponseDataToJSON(value.data),
  };
}

