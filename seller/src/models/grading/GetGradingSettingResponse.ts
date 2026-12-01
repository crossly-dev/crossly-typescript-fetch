import { exists, mapValues } from '../../runtime.ts';
import {
  GetGradingSettingResponseData,
  GetGradingSettingResponseDataFromJSON,
  GetGradingSettingResponseDataFromJSONTyped,
  GetGradingSettingResponseDataToJSON,
} from './GetGradingSettingResponseData.ts';

export interface GetGradingSettingResponse {
  data: GetGradingSettingResponseData;
}

export function GetGradingSettingResponseFromJSON(json: any): GetGradingSettingResponse {
  return GetGradingSettingResponseFromJSONTyped(json, false);
}

export function GetGradingSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetGradingSettingResponseDataFromJSON(json['data']),
  };
}

export function GetGradingSettingResponseToJSON(value?: GetGradingSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetGradingSettingResponseDataToJSON(value.data),
  };
}

