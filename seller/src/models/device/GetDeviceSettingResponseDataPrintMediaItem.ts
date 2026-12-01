export enum GetDeviceSettingResponseDataPrintMediaItem {
  _4x6 = '4x6',
  Letter = 'letter',
  A4 = 'a4',
  _2x2 = '2x2',
  _1x1 = '1x1',
  _2x35 = '2x3.5'
}

export function GetDeviceSettingResponseDataPrintMediaItemFromJSON(json: any): GetDeviceSettingResponseDataPrintMediaItem {
  return GetDeviceSettingResponseDataPrintMediaItemFromJSONTyped(json, false);
}

export function GetDeviceSettingResponseDataPrintMediaItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponseDataPrintMediaItem {
  return json as GetDeviceSettingResponseDataPrintMediaItem;
}

export function GetDeviceSettingResponseDataPrintMediaItemToJSON(value?: GetDeviceSettingResponseDataPrintMediaItem | null): any {
  return value as any;
}

