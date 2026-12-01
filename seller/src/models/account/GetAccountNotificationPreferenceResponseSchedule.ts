import { exists, mapValues } from '../../runtime.ts';
import {
  GetAccountNotificationPreferenceResponseScheduleDigest,
  GetAccountNotificationPreferenceResponseScheduleDigestFromJSON,
  GetAccountNotificationPreferenceResponseScheduleDigestFromJSONTyped,
  GetAccountNotificationPreferenceResponseScheduleDigestToJSON,
} from './GetAccountNotificationPreferenceResponseScheduleDigest.ts';
import {
  GetAccountNotificationPreferenceResponseScheduleQuietHours,
  GetAccountNotificationPreferenceResponseScheduleQuietHoursFromJSON,
  GetAccountNotificationPreferenceResponseScheduleQuietHoursFromJSONTyped,
  GetAccountNotificationPreferenceResponseScheduleQuietHoursToJSON,
} from './GetAccountNotificationPreferenceResponseScheduleQuietHours.ts';

/**
 * When alerts reach you: quiet hours, the digest, per-store overrides (./notification-schedule.ts).
 */
export interface GetAccountNotificationPreferenceResponseSchedule {
  /**
   * Per-store overrides, by storefront id.
   */
  stores: { [key: string]: any; };
  quietHours?: GetAccountNotificationPreferenceResponseScheduleQuietHours | null;
  digest: GetAccountNotificationPreferenceResponseScheduleDigest;
}

export function GetAccountNotificationPreferenceResponseScheduleFromJSON(json: any): GetAccountNotificationPreferenceResponseSchedule {
  return GetAccountNotificationPreferenceResponseScheduleFromJSONTyped(json, false);
}

export function GetAccountNotificationPreferenceResponseScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponseSchedule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stores': json['stores'],
    'quietHours': !exists(json, 'quietHours') ? undefined : GetAccountNotificationPreferenceResponseScheduleQuietHoursFromJSON(json['quietHours']),
    'digest': GetAccountNotificationPreferenceResponseScheduleDigestFromJSON(json['digest']),
  };
}

export function GetAccountNotificationPreferenceResponseScheduleToJSON(value?: GetAccountNotificationPreferenceResponseSchedule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stores': value.stores,
    'quietHours': GetAccountNotificationPreferenceResponseScheduleQuietHoursToJSON(value.quietHours),
    'digest': GetAccountNotificationPreferenceResponseScheduleDigestToJSON(value.digest),
  };
}

