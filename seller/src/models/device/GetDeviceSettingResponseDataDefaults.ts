import { exists, mapValues } from '../../runtime.ts';
/**
 * The server policy's defaults, so a control can say "Crossly default (7)".
 */
export interface GetDeviceSettingResponseDataDefaults {
  backupEveryHours: number;
  backupKeep: number;
}

export function GetDeviceSettingResponseDataDefaultsFromJSON(json: any): GetDeviceSettingResponseDataDefaults {
  return GetDeviceSettingResponseDataDefaultsFromJSONTyped(json, false);
}

export function GetDeviceSettingResponseDataDefaultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponseDataDefaults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'backupEveryHours': json['backupEveryHours'],
    'backupKeep': json['backupKeep'],
  };
}

export function GetDeviceSettingResponseDataDefaultsToJSON(value?: GetDeviceSettingResponseDataDefaults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'backupEveryHours': value.backupEveryHours,
    'backupKeep': value.backupKeep,
  };
}

