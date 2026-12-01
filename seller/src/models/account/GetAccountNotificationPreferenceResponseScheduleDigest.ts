import { exists, mapValues } from '../../runtime.ts';
import {
  GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem,
  GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemFromJSON,
  GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemFromJSONTyped,
  GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemToJSON,
} from './GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem.ts';

export interface GetAccountNotificationPreferenceResponseScheduleDigest {
  mode: GetAccountNotificationPreferenceResponseScheduleDigestModeEnum;
  /**
   * 0–23, local hour in `tz` the digest goes out.
   */
  hour: number;
  tz: string;
  /**
   * The groups that wait for the digest instead of pinging one by one.
   */
  groups: Array<GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem>;
}

export enum GetAccountNotificationPreferenceResponseScheduleDigestModeEnum {
  Off = 'off',
  Daily = 'daily',
  Weekly = 'weekly'
}

export function GetAccountNotificationPreferenceResponseScheduleDigestFromJSON(json: any): GetAccountNotificationPreferenceResponseScheduleDigest {
  return GetAccountNotificationPreferenceResponseScheduleDigestFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseScheduleDigestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponseScheduleDigest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'hour': json['hour'],
    'tz': json['tz'],
    'groups': ((json['groups'] as Array<any>).map(GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemFromJSON)),
  };
}

export function GetAccountNotificationPreferenceResponseScheduleDigestToJSON(value?: GetAccountNotificationPreferenceResponseScheduleDigest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'hour': value.hour,
    'tz': value.tz,
    'groups': ((value.groups as Array<any>).map(GetAccountNotificationPreferenceResponseScheduleDigestGroupsItemToJSON)),
  };
}

