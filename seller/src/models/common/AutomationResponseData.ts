import { exists, mapValues } from '../../runtime.ts';
import {
  AutomationResponseDataLimits,
  AutomationResponseDataLimitsFromJSON,
  AutomationResponseDataLimitsFromJSONTyped,
  AutomationResponseDataLimitsToJSON,
} from './AutomationResponseDataLimits.ts';
import {
  AutomationResponseDataQuietHours,
  AutomationResponseDataQuietHoursFromJSON,
  AutomationResponseDataQuietHoursFromJSONTyped,
  AutomationResponseDataQuietHoursToJSON,
} from './AutomationResponseDataQuietHours.ts';

export interface AutomationResponseData {
  /**
   * null when the seller has no store yet (the defaults are shown; the first save creates the store).
   */
  storeId?: string | null;
  /**
   * The pause is in force right now (paused, and its date, if any, still ahead).
   */
  pausedNow: boolean;
  /**
   * The zone days and quiet hours are counted in.
   */
  timezone: string;
  /**
   * Every daily limit in force, recommended values alongside.
   */
  limits: Array<AutomationResponseDataLimits>;
  paused: boolean;
  /**
   * ISO time the pause lifts by itself; null = until resumed.
   */
  pausedUntil?: string | null;
  quietHours?: AutomationResponseDataQuietHours | null;
  platformCaps: { [key: string]: any; };
  maxSingleDropBps?: number | null;
  maxDropPer30dBps?: number | null;
  protectedTags: Array<string>;
  minMarginBps?: number | null;
  updatedAt?: string | null;
}

export function AutomationResponseDataFromJSON(json: any): AutomationResponseData {
  return AutomationResponseDataFromJSONTyped(json, false);
}

export function AutomationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storeId': !exists(json, 'storeId') ? undefined : json['storeId'],
    'pausedNow': json['pausedNow'],
    'timezone': json['timezone'],
    'limits': ((json['limits'] as Array<any>).map(AutomationResponseDataLimitsFromJSON)),
    'paused': json['paused'],
    'pausedUntil': !exists(json, 'pausedUntil') ? undefined : json['pausedUntil'],
    'quietHours': !exists(json, 'quietHours') ? undefined : AutomationResponseDataQuietHoursFromJSON(json['quietHours']),
    'platformCaps': json['platformCaps'],
    'maxSingleDropBps': !exists(json, 'maxSingleDropBps') ? undefined : json['maxSingleDropBps'],
    'maxDropPer30dBps': !exists(json, 'maxDropPer30dBps') ? undefined : json['maxDropPer30dBps'],
    'protectedTags': json['protectedTags'],
    'minMarginBps': !exists(json, 'minMarginBps') ? undefined : json['minMarginBps'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function AutomationResponseDataToJSON(value?: AutomationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storeId': value.storeId,
    'pausedNow': value.pausedNow,
    'timezone': value.timezone,
    'limits': ((value.limits as Array<any>).map(AutomationResponseDataLimitsToJSON)),
    'paused': value.paused,
    'pausedUntil': value.pausedUntil,
    'quietHours': AutomationResponseDataQuietHoursToJSON(value.quietHours),
    'platformCaps': value.platformCaps,
    'maxSingleDropBps': value.maxSingleDropBps,
    'maxDropPer30dBps': value.maxDropPer30dBps,
    'protectedTags': value.protectedTags,
    'minMarginBps': value.minMarginBps,
    'updatedAt': value.updatedAt,
  };
}

