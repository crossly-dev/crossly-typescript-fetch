import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldAttendantResponseDataHoursDays,
  UpdateWorldAttendantResponseDataHoursDaysFromJSON,
  UpdateWorldAttendantResponseDataHoursDaysFromJSONTyped,
  UpdateWorldAttendantResponseDataHoursDaysToJSON,
} from './UpdateWorldAttendantResponseDataHoursDays.ts';

export interface UpdateWorldAttendantResponseDataHours {
  timezone: string;
  days: UpdateWorldAttendantResponseDataHoursDays;
}

export function UpdateWorldAttendantResponseDataHoursFromJSON(json: any): UpdateWorldAttendantResponseDataHours {
  return UpdateWorldAttendantResponseDataHoursFromJSONTyped(json, false);
}

export function UpdateWorldAttendantResponseDataHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantResponseDataHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': json['timezone'],
    'days': UpdateWorldAttendantResponseDataHoursDaysFromJSON(json['days']),
  };
}

export function UpdateWorldAttendantResponseDataHoursToJSON(value?: UpdateWorldAttendantResponseDataHours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timezone': value.timezone,
    'days': UpdateWorldAttendantResponseDataHoursDaysToJSON(value.days),
  };
}

