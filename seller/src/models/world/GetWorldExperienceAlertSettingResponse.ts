import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAlertSettingResponseData,
  GetWorldExperienceAlertSettingResponseDataFromJSON,
  GetWorldExperienceAlertSettingResponseDataFromJSONTyped,
  GetWorldExperienceAlertSettingResponseDataToJSON,
} from './GetWorldExperienceAlertSettingResponseData.ts';

export interface GetWorldExperienceAlertSettingResponse {
  data: GetWorldExperienceAlertSettingResponseData;
}

export function GetWorldExperienceAlertSettingResponseFromJSON(json: any): GetWorldExperienceAlertSettingResponse {
  return GetWorldExperienceAlertSettingResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceAlertSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAlertSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceAlertSettingResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceAlertSettingResponseToJSON(value?: GetWorldExperienceAlertSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceAlertSettingResponseDataToJSON(value.data),
  };
}

