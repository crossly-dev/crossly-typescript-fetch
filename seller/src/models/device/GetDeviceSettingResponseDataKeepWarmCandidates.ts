import { exists, mapValues } from '../../runtime.ts';
export interface GetDeviceSettingResponseDataKeepWarmCandidates {
  accountId: string;
  platform: string;
  /**
   * The handle the seller recognises it by, when we know it.
   */
  label?: string | null;
  status: string;
}

export function GetDeviceSettingResponseDataKeepWarmCandidatesFromJSON(json: any): GetDeviceSettingResponseDataKeepWarmCandidates {
  return GetDeviceSettingResponseDataKeepWarmCandidatesFromJSONTyped(json, false);
}

export function GetDeviceSettingResponseDataKeepWarmCandidatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponseDataKeepWarmCandidates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'platform': json['platform'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'status': json['status'],
  };
}

export function GetDeviceSettingResponseDataKeepWarmCandidatesToJSON(value?: GetDeviceSettingResponseDataKeepWarmCandidates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
    'platform': value.platform,
    'label': value.label,
    'status': value.status,
  };
}

