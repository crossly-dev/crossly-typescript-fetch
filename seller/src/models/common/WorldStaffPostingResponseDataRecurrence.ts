import { exists, mapValues } from '../../runtime.ts';
export interface WorldStaffPostingResponseDataRecurrence {
  freq: WorldStaffPostingResponseDataRecurrenceFreqEnum;
  /**
   * 0 = Sunday ... 6 = Saturday, in the posting's timezone.
   */
  days?: Array<number> | null;
  /**
   * Last day (YYYY-MM-DD, inclusive, in the posting's timezone).
   */
  until?: string | null;
  /**
   * Or: stop after this many shifts.
   */
  count?: number | null;
}

export enum WorldStaffPostingResponseDataRecurrenceFreqEnum {
  Weekly = 'weekly',
  None = 'none'
}

export function WorldStaffPostingResponseDataRecurrenceFromJSON(json: any): WorldStaffPostingResponseDataRecurrence {
  return WorldStaffPostingResponseDataRecurrenceFromJSONTyped(json, false);
}

export function WorldStaffPostingResponseDataRecurrenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataRecurrence {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'freq': json['freq'],
    'days': !exists(json, 'days') ? undefined : json['days'],
    'until': !exists(json, 'until') ? undefined : json['until'],
    'count': !exists(json, 'count') ? undefined : json['count'],
  };
}

export function WorldStaffPostingResponseDataRecurrenceToJSON(value?: WorldStaffPostingResponseDataRecurrence | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'freq': value.freq,
    'days': value.days,
    'until': value.until,
    'count': value.count,
  };
}

