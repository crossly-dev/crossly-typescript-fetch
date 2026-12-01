import { exists, mapValues } from '../../runtime.ts';
export interface GetDeviceSettingResponseDataSettings {
  deviceId: string;
  /**
   * The marketplace accounts this computer keeps signed in. `null` = every eligible connected account (the
   * behaviour before this setting existed); `[]` = none.
   */
  keepWarmAccountIds?: Array<string> | null;
  /**
   * `null` = Crossly's default schedule (the server policy's interval).
   */
  backupSchedule?: GetDeviceSettingResponseDataSettingsBackupScheduleEnum;
  /**
   * How many backups stay on disk. `null` = Crossly's default.
   */
  backupRetention?: number | null;
  /**
   * The printer labels go to when a job names none. One of the computer's reported printers, or null.
   */
  defaultLabelPrinter?: string | null;
  /**
   * The label size a job that names none prints at. `null` = whatever the job's caller asked for.
   */
  defaultLabelSize?: GetDeviceSettingResponseDataSettingsDefaultLabelSizeEnum;
  updatedAt?: string | null;
}

export enum GetDeviceSettingResponseDataSettingsBackupScheduleEnum {
  Off = 'off',
  Daily = 'daily',
  Weekly = 'weekly'
}/**
*/
export enum GetDeviceSettingResponseDataSettingsDefaultLabelSizeEnum {
  _4x6 = '4x6',
  Letter = 'letter',
  A4 = 'a4',
  _2x2 = '2x2',
  _1x1 = '1x1',
  _2x35 = '2x3.5'
}

export function GetDeviceSettingResponseDataSettingsFromJSON(json: any): GetDeviceSettingResponseDataSettings {
  return GetDeviceSettingResponseDataSettingsFromJSONTyped(json, false);
}

export function GetDeviceSettingResponseDataSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponseDataSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deviceId': json['deviceId'],
    'keepWarmAccountIds': !exists(json, 'keepWarmAccountIds') ? undefined : json['keepWarmAccountIds'],
    'backupSchedule': !exists(json, 'backupSchedule') ? undefined : json['backupSchedule'],
    'backupRetention': !exists(json, 'backupRetention') ? undefined : json['backupRetention'],
    'defaultLabelPrinter': !exists(json, 'defaultLabelPrinter') ? undefined : json['defaultLabelPrinter'],
    'defaultLabelSize': !exists(json, 'defaultLabelSize') ? undefined : json['defaultLabelSize'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetDeviceSettingResponseDataSettingsToJSON(value?: GetDeviceSettingResponseDataSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deviceId': value.deviceId,
    'keepWarmAccountIds': value.keepWarmAccountIds,
    'backupSchedule': value.backupSchedule,
    'backupRetention': value.backupRetention,
    'defaultLabelPrinter': value.defaultLabelPrinter,
    'defaultLabelSize': value.defaultLabelSize,
    'updatedAt': value.updatedAt,
  };
}

