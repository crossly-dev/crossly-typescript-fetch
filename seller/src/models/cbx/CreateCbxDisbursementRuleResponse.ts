import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxDisbursementRuleResponseData,
  CreateCbxDisbursementRuleResponseDataFromJSON,
  CreateCbxDisbursementRuleResponseDataFromJSONTyped,
  CreateCbxDisbursementRuleResponseDataToJSON,
} from './CreateCbxDisbursementRuleResponseData.ts';

export interface CreateCbxDisbursementRuleResponse {
  data: CreateCbxDisbursementRuleResponseData;
}

export function CreateCbxDisbursementRuleResponseFromJSON(json: any): CreateCbxDisbursementRuleResponse {
  return CreateCbxDisbursementRuleResponseFromJSONTyped(json, false);
}

export function CreateCbxDisbursementRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxDisbursementRuleResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxDisbursementRuleResponseToJSON(value?: CreateCbxDisbursementRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxDisbursementRuleResponseDataToJSON(value.data),
  };
}

