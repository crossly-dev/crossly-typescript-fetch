import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceSettingResponseDataSettings,
  GetDeviceSettingResponseDataSettingsFromJSON,
  GetDeviceSettingResponseDataSettingsFromJSONTyped,
  GetDeviceSettingResponseDataSettingsToJSON,
} from './GetDeviceSettingResponseDataSettings.ts';

export interface UpdateDeviceSettingResponse {
  data: GetDeviceSettingResponseDataSettings;
}

export function UpdateDeviceSettingResponseFromJSON(json: any): UpdateDeviceSettingResponse {
  return UpdateDeviceSettingResponseFromJSONTyped(json, false);
}

export function UpdateDeviceSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeviceSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDeviceSettingResponseDataSettingsFromJSON(json['data']),
  };
}

export function UpdateDeviceSettingResponseToJSON(value?: UpdateDeviceSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeviceSettingResponseDataSettingsToJSON(value.data),
  };
}

