import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingRepayResponseData,
  CreateFundingRepayResponseDataFromJSON,
  CreateFundingRepayResponseDataFromJSONTyped,
  CreateFundingRepayResponseDataToJSON,
} from './CreateFundingRepayResponseData.ts';

export interface CreateFundingRepayResponse {
  data: CreateFundingRepayResponseData;
}

export function CreateFundingRepayResponseFromJSON(json: any): CreateFundingRepayResponse {
  return CreateFundingRepayResponseFromJSONTyped(json, false);
}

export function CreateFundingRepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingRepayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingRepayResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingRepayResponseToJSON(value?: CreateFundingRepayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingRepayResponseDataToJSON(value.data),
  };
}

