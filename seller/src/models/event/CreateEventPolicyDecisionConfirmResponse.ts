import { exists, mapValues } from '../../runtime.ts';
import {
  CreateEventPolicyDecisionConfirmResponseData,
  CreateEventPolicyDecisionConfirmResponseDataFromJSON,
  CreateEventPolicyDecisionConfirmResponseDataFromJSONTyped,
  CreateEventPolicyDecisionConfirmResponseDataToJSON,
} from './CreateEventPolicyDecisionConfirmResponseData.ts';

export interface CreateEventPolicyDecisionConfirmResponse {
  data: CreateEventPolicyDecisionConfirmResponseData;
}

export function CreateEventPolicyDecisionConfirmResponseFromJSON(json: any): CreateEventPolicyDecisionConfirmResponse {
  return CreateEventPolicyDecisionConfirmResponseFromJSONTyped(json, false);
}

export function CreateEventPolicyDecisionConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEventPolicyDecisionConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateEventPolicyDecisionConfirmResponseDataFromJSON(json['data']),
  };
}

export function CreateEventPolicyDecisionConfirmResponseToJSON(value?: CreateEventPolicyDecisionConfirmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateEventPolicyDecisionConfirmResponseDataToJSON(value.data),
  };
}

