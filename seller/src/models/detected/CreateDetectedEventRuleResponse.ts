import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleResponseData,
  CreateDetectedEventRuleResponseDataFromJSON,
  CreateDetectedEventRuleResponseDataFromJSONTyped,
  CreateDetectedEventRuleResponseDataToJSON,
} from './CreateDetectedEventRuleResponseData.ts';

export interface CreateDetectedEventRuleResponse {
  data: CreateDetectedEventRuleResponseData;
}

export function CreateDetectedEventRuleResponseFromJSON(json: any): CreateDetectedEventRuleResponse {
  return CreateDetectedEventRuleResponseFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDetectedEventRuleResponseDataFromJSON(json['data']),
  };
}

export function CreateDetectedEventRuleResponseToJSON(value?: CreateDetectedEventRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDetectedEventRuleResponseDataToJSON(value.data),
  };
}

