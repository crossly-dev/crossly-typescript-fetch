import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldAttendantRequestHoursDays,
  UpdateWorldAttendantRequestHoursDaysFromJSON,
  UpdateWorldAttendantRequestHoursDaysFromJSONTyped,
  UpdateWorldAttendantRequestHoursDaysToJSON,
} from './UpdateWorldAttendantRequestHoursDays.ts';

export interface UpdateWorldAttendantRequestHours {
  timezone: string;
  days: UpdateWorldAttendantRequestHoursDays;
}

export function UpdateWorldAttendantRequestHoursFromJSON(json: any): UpdateWorldAttendantRequestHours {
  return UpdateWorldAttendantRequestHoursFromJSONTyped(json, false);
}

export function UpdateWorldAttendantRequestHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': json['timezone'],
    'days': UpdateWorldAttendantRequestHoursDaysFromJSON(json['days']),
  };
}

export function UpdateWorldAttendantRequestHoursToJSON(value?: UpdateWorldAttendantRequestHours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timezone': value.timezone,
    'days': UpdateWorldAttendantRequestHoursDaysToJSON(value.days),
  };
}

