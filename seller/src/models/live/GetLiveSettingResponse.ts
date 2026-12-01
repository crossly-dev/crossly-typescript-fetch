import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveSettingResponseData,
  GetLiveSettingResponseDataFromJSON,
  GetLiveSettingResponseDataFromJSONTyped,
  GetLiveSettingResponseDataToJSON,
} from './GetLiveSettingResponseData.ts';

export interface GetLiveSettingResponse {
  data: GetLiveSettingResponseData;
}

export function GetLiveSettingResponseFromJSON(json: any): GetLiveSettingResponse {
  return GetLiveSettingResponseFromJSONTyped(json, false);
}

export function GetLiveSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLiveSettingResponseDataFromJSON(json['data']),
  };
}

export function GetLiveSettingResponseToJSON(value?: GetLiveSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLiveSettingResponseDataToJSON(value.data),
  };
}

