import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingDrawResponseData,
  CreateFundingDrawResponseDataFromJSON,
  CreateFundingDrawResponseDataFromJSONTyped,
  CreateFundingDrawResponseDataToJSON,
} from './CreateFundingDrawResponseData.ts';

export interface CreateFundingDrawResponse {
  data: CreateFundingDrawResponseData;
}

export function CreateFundingDrawResponseFromJSON(json: any): CreateFundingDrawResponse {
  return CreateFundingDrawResponseFromJSONTyped(json, false);
}

export function CreateFundingDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingDrawResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingDrawResponseToJSON(value?: CreateFundingDrawResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingDrawResponseDataToJSON(value.data),
  };
}

