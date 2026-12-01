import { exists, mapValues } from '../../runtime.ts';
export interface UpdateDeviceSettingRequest {
  keepWarmAccountIds?: Array<string> | null;
  backupSchedule?: UpdateDeviceSettingRequestBackupScheduleEnum;
  backupRetention?: number | null;
  defaultLabelPrinter?: string | null;
  defaultLabelSize?: UpdateDeviceSettingRequestDefaultLabelSizeEnum;
}

export enum UpdateDeviceSettingRequestBackupScheduleEnum {
  Off = 'off',
  Daily = 'daily',
  Weekly = 'weekly'
}/**
*/
export enum UpdateDeviceSettingRequestDefaultLabelSizeEnum {
  _4x6 = '4x6',
  Letter = 'letter',
  A4 = 'a4',
  _2x2 = '2x2',
  _1x1 = '1x1',
  _2x35 = '2x3.5'
}

export function UpdateDeviceSettingRequestFromJSON(json: any): UpdateDeviceSettingRequest {
  return UpdateDeviceSettingRequestFromJSONTyped(json, false);
}

export function UpdateDeviceSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeviceSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keepWarmAccountIds': !exists(json, 'keepWarmAccountIds') ? undefined : json['keepWarmAccountIds'],
    'backupSchedule': !exists(json, 'backupSchedule') ? undefined : json['backupSchedule'],
    'backupRetention': !exists(json, 'backupRetention') ? undefined : json['backupRetention'],
    'defaultLabelPrinter': !exists(json, 'defaultLabelPrinter') ? undefined : json['defaultLabelPrinter'],
    'defaultLabelSize': !exists(json, 'defaultLabelSize') ? undefined : json['defaultLabelSize'],
  };
}

export function UpdateDeviceSettingRequestToJSON(value?: UpdateDeviceSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keepWarmAccountIds': value.keepWarmAccountIds,
    'backupSchedule': value.backupSchedule,
    'backupRetention': value.backupRetention,
    'defaultLabelPrinter': value.defaultLabelPrinter,
    'defaultLabelSize': value.defaultLabelSize,
  };
}

