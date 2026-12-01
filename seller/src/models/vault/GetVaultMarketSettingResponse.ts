import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSettingResponseSettings,
  GetVaultMarketSettingResponseSettingsFromJSON,
  GetVaultMarketSettingResponseSettingsFromJSONTyped,
  GetVaultMarketSettingResponseSettingsToJSON,
} from './GetVaultMarketSettingResponseSettings.ts';

export interface GetVaultMarketSettingResponse {
  settings: GetVaultMarketSettingResponseSettings;
}

export function GetVaultMarketSettingResponseFromJSON(json: any): GetVaultMarketSettingResponse {
  return GetVaultMarketSettingResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settings': GetVaultMarketSettingResponseSettingsFromJSON(json['settings']),
  };
}

export function GetVaultMarketSettingResponseToJSON(value?: GetVaultMarketSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'settings': GetVaultMarketSettingResponseSettingsToJSON(value.settings),
  };
}

