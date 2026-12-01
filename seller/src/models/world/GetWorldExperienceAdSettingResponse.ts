import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAdSettingResponseSettings,
  GetWorldExperienceAdSettingResponseSettingsFromJSON,
  GetWorldExperienceAdSettingResponseSettingsFromJSONTyped,
  GetWorldExperienceAdSettingResponseSettingsToJSON,
} from './GetWorldExperienceAdSettingResponseSettings.ts';

export interface GetWorldExperienceAdSettingResponse {
  settings: GetWorldExperienceAdSettingResponseSettings;
}

export function GetWorldExperienceAdSettingResponseFromJSON(json: any): GetWorldExperienceAdSettingResponse {
  return GetWorldExperienceAdSettingResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceAdSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settings': GetWorldExperienceAdSettingResponseSettingsFromJSON(json['settings']),
  };
}

export function GetWorldExperienceAdSettingResponseToJSON(value?: GetWorldExperienceAdSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'settings': GetWorldExperienceAdSettingResponseSettingsToJSON(value.settings),
  };
}

