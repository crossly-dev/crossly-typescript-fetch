import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSubjectSpendPlanResponseData,
  CreateCbxSubjectSpendPlanResponseDataFromJSON,
  CreateCbxSubjectSpendPlanResponseDataFromJSONTyped,
  CreateCbxSubjectSpendPlanResponseDataToJSON,
} from './CreateCbxSubjectSpendPlanResponseData.ts';

export interface CreateCbxSubjectSpendPlanResponse {
  data: CreateCbxSubjectSpendPlanResponseData;
}

export function CreateCbxSubjectSpendPlanResponseFromJSON(json: any): CreateCbxSubjectSpendPlanResponse {
  return CreateCbxSubjectSpendPlanResponseFromJSONTyped(json, false);
}

export function CreateCbxSubjectSpendPlanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectSpendPlanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxSubjectSpendPlanResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxSubjectSpendPlanResponseToJSON(value?: CreateCbxSubjectSpendPlanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxSubjectSpendPlanResponseDataToJSON(value.data),
  };
}

