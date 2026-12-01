import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleCopyResponseData,
  CreateDetectedEventRuleCopyResponseDataFromJSON,
  CreateDetectedEventRuleCopyResponseDataFromJSONTyped,
  CreateDetectedEventRuleCopyResponseDataToJSON,
} from './CreateDetectedEventRuleCopyResponseData.ts';

export interface CreateDetectedEventRuleCopyResponse {
  data: CreateDetectedEventRuleCopyResponseData;
}

export function CreateDetectedEventRuleCopyResponseFromJSON(json: any): CreateDetectedEventRuleCopyResponse {
  return CreateDetectedEventRuleCopyResponseFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDetectedEventRuleCopyResponseDataFromJSON(json['data']),
  };
}

export function CreateDetectedEventRuleCopyResponseToJSON(value?: CreateDetectedEventRuleCopyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDetectedEventRuleCopyResponseDataToJSON(value.data),
  };
}

