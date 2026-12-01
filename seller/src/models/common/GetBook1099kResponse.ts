import { exists, mapValues } from '../../runtime.ts';
import {
  GetBook1099kResponseData,
  GetBook1099kResponseDataFromJSON,
  GetBook1099kResponseDataFromJSONTyped,
  GetBook1099kResponseDataToJSON,
} from './GetBook1099kResponseData.ts';

export interface GetBook1099kResponse {
  data: GetBook1099kResponseData;
}

export function GetBook1099kResponseFromJSON(json: any): GetBook1099kResponse {
  return GetBook1099kResponseFromJSONTyped(json, false);
}

export function GetBook1099kResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBook1099kResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBook1099kResponseDataFromJSON(json['data']),
  };
}

export function GetBook1099kResponseToJSON(value?: GetBook1099kResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBook1099kResponseDataToJSON(value.data),
  };
}

