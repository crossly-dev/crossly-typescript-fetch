import { exists, mapValues } from '../../runtime.ts';
import {
  GetInboxSettingResponseSettings,
  GetInboxSettingResponseSettingsFromJSON,
  GetInboxSettingResponseSettingsFromJSONTyped,
  GetInboxSettingResponseSettingsToJSON,
} from './GetInboxSettingResponseSettings.ts';

export interface GetInboxSettingResponse {
  settings: GetInboxSettingResponseSettings;
}

export function GetInboxSettingResponseFromJSON(json: any): GetInboxSettingResponse {
  return GetInboxSettingResponseFromJSONTyped(json, false);
}

export function GetInboxSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settings': GetInboxSettingResponseSettingsFromJSON(json['settings']),
  };
}

export function GetInboxSettingResponseToJSON(value?: GetInboxSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'settings': GetInboxSettingResponseSettingsToJSON(value.settings),
  };
}

