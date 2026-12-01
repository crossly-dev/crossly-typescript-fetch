import { exists, mapValues } from '../../runtime.ts';
export interface AutomationResponseDataQuietHours {
  /**
   * 'HH:MM', 24-hour.
   */
  start: string;
  end: string;
  /**
   * IANA zone; null = the seller's own zone.
   */
  tz?: string | null;
  /**
   * Weekdays (0 = Sunday) the window STARTS on; empty or missing = every day.
   */
  days?: Array<number> | null;
}

export function AutomationResponseDataQuietHoursFromJSON(json: any): AutomationResponseDataQuietHours {
  return AutomationResponseDataQuietHoursFromJSONTyped(json, false);
}

export function AutomationResponseDataQuietHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationResponseDataQuietHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': json['start'],
    'end': json['end'],
    'tz': !exists(json, 'tz') ? undefined : json['tz'],
    'days': !exists(json, 'days') ? undefined : json['days'],
  };
}

export function AutomationResponseDataQuietHoursToJSON(value?: AutomationResponseDataQuietHours | null): any {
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
    'days': value.days,
  };
}

