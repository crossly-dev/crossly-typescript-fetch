import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookExpenseResponseData,
  GetBookExpenseResponseDataFromJSON,
  GetBookExpenseResponseDataFromJSONTyped,
  GetBookExpenseResponseDataToJSON,
} from './GetBookExpenseResponseData.ts';

export interface GetBookExpenseResponse {
  data: GetBookExpenseResponseData;
}

export function GetBookExpenseResponseFromJSON(json: any): GetBookExpenseResponse {
  return GetBookExpenseResponseFromJSONTyped(json, false);
}

export function GetBookExpenseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookExpenseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBookExpenseResponseDataFromJSON(json['data']),
  };
}

export function GetBookExpenseResponseToJSON(value?: GetBookExpenseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBookExpenseResponseDataToJSON(value.data),
  };
}

