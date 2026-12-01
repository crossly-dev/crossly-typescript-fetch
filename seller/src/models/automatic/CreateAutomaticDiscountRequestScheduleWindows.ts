import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomaticDiscountRequestScheduleWindows {
  startMinute: number;
  endMinute: number;
  /**
   * 0 = Sunday … 6 = Saturday. Empty = every day.
   */
  days?: Array<number>;
}

export function CreateAutomaticDiscountRequestScheduleWindowsFromJSON(json: any): CreateAutomaticDiscountRequestScheduleWindows {
  return CreateAutomaticDiscountRequestScheduleWindowsFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountRequestScheduleWindowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequestScheduleWindows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startMinute': json['startMinute'],
    'endMinute': json['endMinute'],
    'days': !exists(json, 'days') ? undefined : json['days'],
  };
}

export function CreateAutomaticDiscountRequestScheduleWindowsToJSON(value?: CreateAutomaticDiscountRequestScheduleWindows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startMinute': value.startMinute,
    'endMinute': value.endMinute,
    'days': value.days,
  };
}

