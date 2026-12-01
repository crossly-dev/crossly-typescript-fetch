import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBookExpenseImportResponseData,
  CreateBookExpenseImportResponseDataFromJSON,
  CreateBookExpenseImportResponseDataFromJSONTyped,
  CreateBookExpenseImportResponseDataToJSON,
} from './CreateBookExpenseImportResponseData.ts';

export interface CreateBookExpenseImportResponse {
  data: CreateBookExpenseImportResponseData;
}

export function CreateBookExpenseImportResponseFromJSON(json: any): CreateBookExpenseImportResponse {
  return CreateBookExpenseImportResponseFromJSONTyped(json, false);
}

export function CreateBookExpenseImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBookExpenseImportResponseDataFromJSON(json['data']),
  };
}

export function CreateBookExpenseImportResponseToJSON(value?: CreateBookExpenseImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBookExpenseImportResponseDataToJSON(value.data),
  };
}

