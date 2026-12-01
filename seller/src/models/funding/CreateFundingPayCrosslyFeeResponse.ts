import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingPayCrosslyFeeResponseData,
  CreateFundingPayCrosslyFeeResponseDataFromJSON,
  CreateFundingPayCrosslyFeeResponseDataFromJSONTyped,
  CreateFundingPayCrosslyFeeResponseDataToJSON,
} from './CreateFundingPayCrosslyFeeResponseData.ts';

export interface CreateFundingPayCrosslyFeeResponse {
  data: CreateFundingPayCrosslyFeeResponseData;
}

export function CreateFundingPayCrosslyFeeResponseFromJSON(json: any): CreateFundingPayCrosslyFeeResponse {
  return CreateFundingPayCrosslyFeeResponseFromJSONTyped(json, false);
}

export function CreateFundingPayCrosslyFeeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayCrosslyFeeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingPayCrosslyFeeResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingPayCrosslyFeeResponseToJSON(value?: CreateFundingPayCrosslyFeeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingPayCrosslyFeeResponseDataToJSON(value.data),
  };
}

