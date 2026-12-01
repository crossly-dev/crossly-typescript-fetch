import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxSpendReverseResponseData,
  CreateCbxSpendReverseResponseDataFromJSON,
  CreateCbxSpendReverseResponseDataFromJSONTyped,
  CreateCbxSpendReverseResponseDataToJSON,
} from './CreateCbxSpendReverseResponseData.ts';

export interface CreateCbxSpendReverseResponse {
  data: CreateCbxSpendReverseResponseData;
}

export function CreateCbxSpendReverseResponseFromJSON(json: any): CreateCbxSpendReverseResponse {
  return CreateCbxSpendReverseResponseFromJSONTyped(json, false);
}

export function CreateCbxSpendReverseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSpendReverseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxSpendReverseResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxSpendReverseResponseToJSON(value?: CreateCbxSpendReverseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxSpendReverseResponseDataToJSON(value.data),
  };
}

