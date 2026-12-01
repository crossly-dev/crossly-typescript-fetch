import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkCrosspostResponseSchedule {
  scheduled: number;
  perDay: number;
  days: number;
  firstAt: string;
  lastAt: string;
}

export function CreateListingBulkCrosspostResponseScheduleFromJSON(json: any): CreateListingBulkCrosspostResponseSchedule {
  return CreateListingBulkCrosspostResponseScheduleFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostResponseScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostResponseSchedule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scheduled': json['scheduled'],
    'perDay': json['perDay'],
    'days': json['days'],
    'firstAt': json['firstAt'],
    'lastAt': json['lastAt'],
  };
}

export function CreateListingBulkCrosspostResponseScheduleToJSON(value?: CreateListingBulkCrosspostResponseSchedule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scheduled': value.scheduled,
    'perDay': value.perDay,
    'days': value.days,
    'firstAt': value.firstAt,
    'lastAt': value.lastAt,
  };
}

