import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingApplyResponseData,
  CreateFundingApplyResponseDataFromJSON,
  CreateFundingApplyResponseDataFromJSONTyped,
  CreateFundingApplyResponseDataToJSON,
} from './CreateFundingApplyResponseData.ts';

export interface CreateFundingApplyResponse {
  data: CreateFundingApplyResponseData;
}

export function CreateFundingApplyResponseFromJSON(json: any): CreateFundingApplyResponse {
  return CreateFundingApplyResponseFromJSONTyped(json, false);
}

export function CreateFundingApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingApplyResponseToJSON(value?: CreateFundingApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingApplyResponseDataToJSON(value.data),
  };
}

