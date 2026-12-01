import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxAdCreditSpendResponseData,
  CreateCbxAdCreditSpendResponseDataFromJSON,
  CreateCbxAdCreditSpendResponseDataFromJSONTyped,
  CreateCbxAdCreditSpendResponseDataToJSON,
} from './CreateCbxAdCreditSpendResponseData.ts';

export interface CreateCbxAdCreditSpendResponse {
  data: CreateCbxAdCreditSpendResponseData;
}

export function CreateCbxAdCreditSpendResponseFromJSON(json: any): CreateCbxAdCreditSpendResponse {
  return CreateCbxAdCreditSpendResponseFromJSONTyped(json, false);
}

export function CreateCbxAdCreditSpendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditSpendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxAdCreditSpendResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxAdCreditSpendResponseToJSON(value?: CreateCbxAdCreditSpendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxAdCreditSpendResponseDataToJSON(value.data),
  };
}

