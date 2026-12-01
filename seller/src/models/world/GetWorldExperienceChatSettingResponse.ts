import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceChatSettingResponseData,
  GetWorldExperienceChatSettingResponseDataFromJSON,
  GetWorldExperienceChatSettingResponseDataFromJSONTyped,
  GetWorldExperienceChatSettingResponseDataToJSON,
} from './GetWorldExperienceChatSettingResponseData.ts';

export interface GetWorldExperienceChatSettingResponse {
  data: GetWorldExperienceChatSettingResponseData;
}

export function GetWorldExperienceChatSettingResponseFromJSON(json: any): GetWorldExperienceChatSettingResponse {
  return GetWorldExperienceChatSettingResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceChatSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceChatSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceChatSettingResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceChatSettingResponseToJSON(value?: GetWorldExperienceChatSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceChatSettingResponseDataToJSON(value.data),
  };
}

