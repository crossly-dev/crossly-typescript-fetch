import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxMeResponseData,
  GetCbxMeResponseDataFromJSON,
  GetCbxMeResponseDataFromJSONTyped,
  GetCbxMeResponseDataToJSON,
} from './GetCbxMeResponseData.ts';

export interface GetCbxMeResponse {
  data: GetCbxMeResponseData;
}

export function GetCbxMeResponseFromJSON(json: any): GetCbxMeResponse {
  return GetCbxMeResponseFromJSONTyped(json, false);
}

export function GetCbxMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxMeResponseDataFromJSON(json['data']),
  };
}

export function GetCbxMeResponseToJSON(value?: GetCbxMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxMeResponseDataToJSON(value.data),
  };
}

