import { exists, mapValues } from '../../runtime.ts';
import {
  GetConnectionSettingResponseData,
  GetConnectionSettingResponseDataFromJSON,
  GetConnectionSettingResponseDataFromJSONTyped,
  GetConnectionSettingResponseDataToJSON,
} from './GetConnectionSettingResponseData.ts';

export interface GetConnectionSettingResponse {
  data: GetConnectionSettingResponseData;
}

export function GetConnectionSettingResponseFromJSON(json: any): GetConnectionSettingResponse {
  return GetConnectionSettingResponseFromJSONTyped(json, false);
}

export function GetConnectionSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetConnectionSettingResponseDataFromJSON(json['data']),
  };
}

export function GetConnectionSettingResponseToJSON(value?: GetConnectionSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetConnectionSettingResponseDataToJSON(value.data),
  };
}

