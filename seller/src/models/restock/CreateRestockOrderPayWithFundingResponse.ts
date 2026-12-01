import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderPayWithFundingResponseData,
  CreateRestockOrderPayWithFundingResponseDataFromJSON,
  CreateRestockOrderPayWithFundingResponseDataFromJSONTyped,
  CreateRestockOrderPayWithFundingResponseDataToJSON,
} from './CreateRestockOrderPayWithFundingResponseData.ts';

export interface CreateRestockOrderPayWithFundingResponse {
  data: CreateRestockOrderPayWithFundingResponseData;
}

export function CreateRestockOrderPayWithFundingResponseFromJSON(json: any): CreateRestockOrderPayWithFundingResponse {
  return CreateRestockOrderPayWithFundingResponseFromJSONTyped(json, false);
}

export function CreateRestockOrderPayWithFundingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderPayWithFundingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateRestockOrderPayWithFundingResponseDataFromJSON(json['data']),
  };
}

export function CreateRestockOrderPayWithFundingResponseToJSON(value?: CreateRestockOrderPayWithFundingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateRestockOrderPayWithFundingResponseDataToJSON(value.data),
  };
}

