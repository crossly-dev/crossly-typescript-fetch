import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingDrawUseResponseData,
  CreateFundingDrawUseResponseDataFromJSON,
  CreateFundingDrawUseResponseDataFromJSONTyped,
  CreateFundingDrawUseResponseDataToJSON,
} from './CreateFundingDrawUseResponseData.ts';

export interface CreateFundingDrawUseResponse {
  data: CreateFundingDrawUseResponseData;
}

export function CreateFundingDrawUseResponseFromJSON(json: any): CreateFundingDrawUseResponse {
  return CreateFundingDrawUseResponseFromJSONTyped(json, false);
}

export function CreateFundingDrawUseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawUseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingDrawUseResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingDrawUseResponseToJSON(value?: CreateFundingDrawUseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingDrawUseResponseDataToJSON(value.data),
  };
}

