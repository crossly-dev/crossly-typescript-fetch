import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveSettingResponseDataSettings,
  GetLiveSettingResponseDataSettingsFromJSON,
  GetLiveSettingResponseDataSettingsFromJSONTyped,
  GetLiveSettingResponseDataSettingsToJSON,
} from './GetLiveSettingResponseDataSettings.ts';

export interface GetLiveSettingResponseData {
  storefrontId?: string | null;
  settings: GetLiveSettingResponseDataSettings;
}

export function GetLiveSettingResponseDataFromJSON(json: any): GetLiveSettingResponseData {
  return GetLiveSettingResponseDataFromJSONTyped(json, false);
}

export function GetLiveSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'settings': GetLiveSettingResponseDataSettingsFromJSON(json['settings']),
  };
}

export function GetLiveSettingResponseDataToJSON(value?: GetLiveSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'settings': GetLiveSettingResponseDataSettingsToJSON(value.settings),
  };
}

