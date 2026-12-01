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
	if (json == null) return json;
	return {
		'keepWarmAccountIds': json['keepWarmAccountIds'] ?? undefined,
		'backupSchedule': json['backupSchedule'] ?? undefined,
		'backupRetention': json['backupRetention'] ?? undefined,
		'defaultLabelPrinter': json['defaultLabelPrinter'] ?? undefined,
		'defaultLabelSize': json['defaultLabelSize'] ?? undefined,
	};
}
export function UpdateDeviceSettingRequestToJSON(value?: UpdateDeviceSettingRequest | null): any {
	if (value == null) return value;
	return {
		'keepWarmAccountIds': value.keepWarmAccountIds,
		'backupSchedule': value.backupSchedule,
		'backupRetention': value.backupRetention,
		'defaultLabelPrinter': value.defaultLabelPrinter,
		'defaultLabelSize': value.defaultLabelSize,
	};
}
