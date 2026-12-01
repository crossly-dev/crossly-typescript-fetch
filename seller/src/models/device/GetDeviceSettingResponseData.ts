import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceSettingResponseDataDefaults,
  GetDeviceSettingResponseDataDefaultsFromJSON,
  GetDeviceSettingResponseDataDefaultsFromJSONTyped,
  GetDeviceSettingResponseDataDefaultsToJSON,
} from './GetDeviceSettingResponseDataDefaults.ts';
import {
  GetDeviceSettingResponseDataKeepWarmCandidates,
  GetDeviceSettingResponseDataKeepWarmCandidatesFromJSON,
  GetDeviceSettingResponseDataKeepWarmCandidatesFromJSONTyped,
  GetDeviceSettingResponseDataKeepWarmCandidatesToJSON,
} from './GetDeviceSettingResponseDataKeepWarmCandidates.ts';
import {
  GetDeviceSettingResponseDataPrintMediaItem,
  GetDeviceSettingResponseDataPrintMediaItemFromJSON,
  GetDeviceSettingResponseDataPrintMediaItemFromJSONTyped,
  GetDeviceSettingResponseDataPrintMediaItemToJSON,
} from './GetDeviceSettingResponseDataPrintMediaItem.ts';
import {
  GetDeviceSettingResponseDataSettings,
  GetDeviceSettingResponseDataSettingsFromJSON,
  GetDeviceSettingResponseDataSettingsFromJSONTyped,
  GetDeviceSettingResponseDataSettingsToJSON,
} from './GetDeviceSettingResponseDataSettings.ts';

export interface GetDeviceSettingResponseData {
  settings: GetDeviceSettingResponseDataSettings;
  keepWarmCandidates: Array<GetDeviceSettingResponseDataKeepWarmCandidates>;
  printers: Array<string>;
  /**
   * Label sizes this computer can print (protocol.ts printMediaFor).
   */
  printMedia: Array<GetDeviceSettingResponseDataPrintMediaItem>;
  defaults: GetDeviceSettingResponseDataDefaults;
}

export function GetDeviceSettingResponseDataFromJSON(json: any): GetDeviceSettingResponseData {
  return GetDeviceSettingResponseDataFromJSONTyped(json, false);
}

export function GetDeviceSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'settings': GetDeviceSettingResponseDataSettingsFromJSON(json['settings']),
    'keepWarmCandidates': ((json['keepWarmCandidates'] as Array<any>).map(GetDeviceSettingResponseDataKeepWarmCandidatesFromJSON)),
    'printers': json['printers'],
    'printMedia': ((json['printMedia'] as Array<any>).map(GetDeviceSettingResponseDataPrintMediaItemFromJSON)),
    'defaults': GetDeviceSettingResponseDataDefaultsFromJSON(json['defaults']),
  };
}

export function GetDeviceSettingResponseDataToJSON(value?: GetDeviceSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'settings': GetDeviceSettingResponseDataSettingsToJSON(value.settings),
    'keepWarmCandidates': ((value.keepWarmCandidates as Array<any>).map(GetDeviceSettingResponseDataKeepWarmCandidatesToJSON)),
    'printers': value.printers,
    'printMedia': ((value.printMedia as Array<any>).map(GetDeviceSettingResponseDataPrintMediaItemToJSON)),
    'defaults': GetDeviceSettingResponseDataDefaultsToJSON(value.defaults),
  };
}

