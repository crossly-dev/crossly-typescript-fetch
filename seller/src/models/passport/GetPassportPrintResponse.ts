import { exists, mapValues } from '../../runtime.ts';
import {
  GetPassportPrintResponseData,
  GetPassportPrintResponseDataFromJSON,
  GetPassportPrintResponseDataFromJSONTyped,
  GetPassportPrintResponseDataToJSON,
} from './GetPassportPrintResponseData.ts';

export interface GetPassportPrintResponse {
  data: GetPassportPrintResponseData;
}

export function GetPassportPrintResponseFromJSON(json: any): GetPassportPrintResponse {
  return GetPassportPrintResponseFromJSONTyped(json, false);
}

export function GetPassportPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportPrintResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPassportPrintResponseDataFromJSON(json['data']),
  };
}

export function GetPassportPrintResponseToJSON(value?: GetPassportPrintResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPassportPrintResponseDataToJSON(value.data),
  };
}

