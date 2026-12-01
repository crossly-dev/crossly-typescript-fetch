import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgMeResponseData,
  GetTcgMeResponseDataFromJSON,
  GetTcgMeResponseDataFromJSONTyped,
  GetTcgMeResponseDataToJSON,
} from './GetTcgMeResponseData.ts';

export interface GetTcgMeResponse {
  data: GetTcgMeResponseData;
}

export function GetTcgMeResponseFromJSON(json: any): GetTcgMeResponse {
  return GetTcgMeResponseFromJSONTyped(json, false);
}

export function GetTcgMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgMeResponseDataFromJSON(json['data']),
  };
}

export function GetTcgMeResponseToJSON(value?: GetTcgMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgMeResponseDataToJSON(value.data),
  };
}

