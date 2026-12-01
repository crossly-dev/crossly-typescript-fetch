import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSpendResponseData,
  CreateCbxSpendResponseDataFromJSON,
  CreateCbxSpendResponseDataFromJSONTyped,
  CreateCbxSpendResponseDataToJSON,
} from './CreateCbxSpendResponseData.ts';

export interface CreateCbxSpendResponse {
  data: CreateCbxSpendResponseData;
}

export function CreateCbxSpendResponseFromJSON(json: any): CreateCbxSpendResponse {
  return CreateCbxSpendResponseFromJSONTyped(json, false);
}

export function CreateCbxSpendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSpendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxSpendResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxSpendResponseToJSON(value?: CreateCbxSpendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxSpendResponseDataToJSON(value.data),
  };
}

