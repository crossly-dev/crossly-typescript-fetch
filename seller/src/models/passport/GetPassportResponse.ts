import { exists, mapValues } from '../../runtime.ts';
import {
  GetPassportResponseData,
  GetPassportResponseDataFromJSON,
  GetPassportResponseDataFromJSONTyped,
  GetPassportResponseDataToJSON,
} from './GetPassportResponseData.ts';

export interface GetPassportResponse {
  data: GetPassportResponseData;
}

export function GetPassportResponseFromJSON(json: any): GetPassportResponse {
  return GetPassportResponseFromJSONTyped(json, false);
}

export function GetPassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPassportResponseDataFromJSON(json['data']),
  };
}

export function GetPassportResponseToJSON(value?: GetPassportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPassportResponseDataToJSON(value.data),
  };
}

