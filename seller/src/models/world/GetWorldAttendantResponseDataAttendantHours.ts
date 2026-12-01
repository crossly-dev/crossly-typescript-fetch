import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAttendantResponseDataAttendantHoursDays,
  GetWorldAttendantResponseDataAttendantHoursDaysFromJSON,
  GetWorldAttendantResponseDataAttendantHoursDaysFromJSONTyped,
  GetWorldAttendantResponseDataAttendantHoursDaysToJSON,
} from './GetWorldAttendantResponseDataAttendantHoursDays.ts';

export interface GetWorldAttendantResponseDataAttendantHours {
  timezone: string;
  days: GetWorldAttendantResponseDataAttendantHoursDays;
}

export function GetWorldAttendantResponseDataAttendantHoursFromJSON(json: any): GetWorldAttendantResponseDataAttendantHours {
  return GetWorldAttendantResponseDataAttendantHoursFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': json['timezone'],
    'days': GetWorldAttendantResponseDataAttendantHoursDaysFromJSON(json['days']),
  };
}

export function GetWorldAttendantResponseDataAttendantHoursToJSON(value?: GetWorldAttendantResponseDataAttendantHours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timezone': value.timezone,
    'days': GetWorldAttendantResponseDataAttendantHoursDaysToJSON(value.days),
  };
}

