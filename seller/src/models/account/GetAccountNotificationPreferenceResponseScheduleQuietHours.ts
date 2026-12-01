import { exists, mapValues } from '../../runtime.ts';
import {
  GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem,
  GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemFromJSON,
  GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemFromJSONTyped,
  GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemToJSON,
} from './GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem.ts';

export interface GetAccountNotificationPreferenceResponseScheduleQuietHours {
  /**
   * "HH:MM", 24-hour.
   */
  start: string;
  /**
   * "HH:MM", 24-hour; before `start` = the quiet hours run past midnight. Never equal to `start`.
   */
  end: string;
  /**
   * IANA time zone the hours are in.
   */
  tz: string;
  /**
   * Groups that still reach you during quiet hours (a lost marketplace connection, say).
   */
  allowUrgent: Array<GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem>;
}

export function GetAccountNotificationPreferenceResponseScheduleQuietHoursFromJSON(json: any): GetAccountNotificationPreferenceResponseScheduleQuietHours {
  return GetAccountNotificationPreferenceResponseScheduleQuietHoursFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseScheduleQuietHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponseScheduleQuietHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': json['start'],
    'end': json['end'],
    'tz': json['tz'],
    'allowUrgent': ((json['allowUrgent'] as Array<any>).map(GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemFromJSON)),
  };
}

export function GetAccountNotificationPreferenceResponseScheduleQuietHoursToJSON(value?: GetAccountNotificationPreferenceResponseScheduleQuietHours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'start': value.start,
    'end': value.end,
    'tz': value.tz,
    'allowUrgent': ((value.allowUrgent as Array<any>).map(GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItemToJSON)),
  };
}

