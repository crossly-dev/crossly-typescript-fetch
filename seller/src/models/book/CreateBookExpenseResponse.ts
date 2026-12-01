import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBookExpenseResponseData,
  CreateBookExpenseResponseDataFromJSON,
  CreateBookExpenseResponseDataFromJSONTyped,
  CreateBookExpenseResponseDataToJSON,
} from './CreateBookExpenseResponseData.ts';

export interface CreateBookExpenseResponse {
  data: CreateBookExpenseResponseData;
}

export function CreateBookExpenseResponseFromJSON(json: any): CreateBookExpenseResponse {
  return CreateBookExpenseResponseFromJSONTyped(json, false);
}

export function CreateBookExpenseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBookExpenseResponseDataFromJSON(json['data']),
  };
}

export function CreateBookExpenseResponseToJSON(value?: CreateBookExpenseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBookExpenseResponseDataToJSON(value.data),
  };
}

