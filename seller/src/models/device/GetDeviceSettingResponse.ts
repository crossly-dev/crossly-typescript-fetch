import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceSettingResponseData,
  GetDeviceSettingResponseDataFromJSON,
  GetDeviceSettingResponseDataFromJSONTyped,
  GetDeviceSettingResponseDataToJSON,
} from './GetDeviceSettingResponseData.ts';

export interface GetDeviceSettingResponse {
  data: GetDeviceSettingResponseData;
}

export function GetDeviceSettingResponseFromJSON(json: any): GetDeviceSettingResponse {
  return GetDeviceSettingResponseFromJSONTyped(json, false);
}

export function GetDeviceSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDeviceSettingResponseDataFromJSON(json['data']),
  };
}

export function GetDeviceSettingResponseToJSON(value?: GetDeviceSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeviceSettingResponseDataToJSON(value.data),
  };
}

