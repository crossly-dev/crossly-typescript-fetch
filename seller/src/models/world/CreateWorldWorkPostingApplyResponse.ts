import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldWorkPostingApplyResponseData,
  CreateWorldWorkPostingApplyResponseDataFromJSON,
  CreateWorldWorkPostingApplyResponseDataFromJSONTyped,
  CreateWorldWorkPostingApplyResponseDataToJSON,
} from './CreateWorldWorkPostingApplyResponseData.ts';

export interface CreateWorldWorkPostingApplyResponse {
  data: CreateWorldWorkPostingApplyResponseData;
}

export function CreateWorldWorkPostingApplyResponseFromJSON(json: any): CreateWorldWorkPostingApplyResponse {
  return CreateWorldWorkPostingApplyResponseFromJSONTyped(json, false);
}

export function CreateWorldWorkPostingApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldWorkPostingApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldWorkPostingApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldWorkPostingApplyResponseToJSON(value?: CreateWorldWorkPostingApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldWorkPostingApplyResponseDataToJSON(value.data),
  };
}

