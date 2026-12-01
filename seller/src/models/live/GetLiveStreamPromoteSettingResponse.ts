import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamPromoteSettingResponseData,
  GetLiveStreamPromoteSettingResponseDataFromJSON,
  GetLiveStreamPromoteSettingResponseDataFromJSONTyped,
  GetLiveStreamPromoteSettingResponseDataToJSON,
} from './GetLiveStreamPromoteSettingResponseData.ts';

export interface GetLiveStreamPromoteSettingResponse {
  data: GetLiveStreamPromoteSettingResponseData;
}

export function GetLiveStreamPromoteSettingResponseFromJSON(json: any): GetLiveStreamPromoteSettingResponse {
  return GetLiveStreamPromoteSettingResponseFromJSONTyped(json, false);
}

export function GetLiveStreamPromoteSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLiveStreamPromoteSettingResponseDataFromJSON(json['data']),
  };
}

export function GetLiveStreamPromoteSettingResponseToJSON(value?: GetLiveStreamPromoteSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLiveStreamPromoteSettingResponseDataToJSON(value.data),
  };
}

