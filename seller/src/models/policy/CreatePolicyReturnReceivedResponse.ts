import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePolicyReturnReceivedResponseData,
  CreatePolicyReturnReceivedResponseDataFromJSON,
  CreatePolicyReturnReceivedResponseDataFromJSONTyped,
  CreatePolicyReturnReceivedResponseDataToJSON,
} from './CreatePolicyReturnReceivedResponseData.ts';

export interface CreatePolicyReturnReceivedResponse {
  data: CreatePolicyReturnReceivedResponseData;
}

export function CreatePolicyReturnReceivedResponseFromJSON(json: any): CreatePolicyReturnReceivedResponse {
  return CreatePolicyReturnReceivedResponseFromJSONTyped(json, false);
}

export function CreatePolicyReturnReceivedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyReturnReceivedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePolicyReturnReceivedResponseDataFromJSON(json['data']),
  };
}

export function CreatePolicyReturnReceivedResponseToJSON(value?: CreatePolicyReturnReceivedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePolicyReturnReceivedResponseDataToJSON(value.data),
  };
}

