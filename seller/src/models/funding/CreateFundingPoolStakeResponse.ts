import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingPoolStakeResponseData,
  CreateFundingPoolStakeResponseDataFromJSON,
  CreateFundingPoolStakeResponseDataFromJSONTyped,
  CreateFundingPoolStakeResponseDataToJSON,
} from './CreateFundingPoolStakeResponseData.ts';

export interface CreateFundingPoolStakeResponse {
  data: CreateFundingPoolStakeResponseData;
}

export function CreateFundingPoolStakeResponseFromJSON(json: any): CreateFundingPoolStakeResponse {
  return CreateFundingPoolStakeResponseFromJSONTyped(json, false);
}

export function CreateFundingPoolStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPoolStakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingPoolStakeResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingPoolStakeResponseToJSON(value?: CreateFundingPoolStakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingPoolStakeResponseDataToJSON(value.data),
  };
}

