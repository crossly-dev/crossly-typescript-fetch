import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxDisbursementRuleCheckResponseData,
  CreateCbxDisbursementRuleCheckResponseDataFromJSON,
  CreateCbxDisbursementRuleCheckResponseDataFromJSONTyped,
  CreateCbxDisbursementRuleCheckResponseDataToJSON,
} from './CreateCbxDisbursementRuleCheckResponseData.ts';

export interface CreateCbxDisbursementRuleCheckResponse {
  data: CreateCbxDisbursementRuleCheckResponseData;
}

export function CreateCbxDisbursementRuleCheckResponseFromJSON(json: any): CreateCbxDisbursementRuleCheckResponse {
  return CreateCbxDisbursementRuleCheckResponseFromJSONTyped(json, false);
}

export function CreateCbxDisbursementRuleCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxDisbursementRuleCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxDisbursementRuleCheckResponseToJSON(value?: CreateCbxDisbursementRuleCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxDisbursementRuleCheckResponseDataToJSON(value.data),
  };
}

