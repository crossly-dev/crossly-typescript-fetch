import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgPrintResponseData,
  GetTcgPrintResponseDataFromJSON,
  GetTcgPrintResponseDataFromJSONTyped,
  GetTcgPrintResponseDataToJSON,
} from './GetTcgPrintResponseData.ts';

export interface GetTcgPrintResponse {
  data: GetTcgPrintResponseData;
}

export function GetTcgPrintResponseFromJSON(json: any): GetTcgPrintResponse {
  return GetTcgPrintResponseFromJSONTyped(json, false);
}

export function GetTcgPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgPrintResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgPrintResponseDataFromJSON(json['data']),
  };
}

export function GetTcgPrintResponseToJSON(value?: GetTcgPrintResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgPrintResponseDataToJSON(value.data),
  };
}

