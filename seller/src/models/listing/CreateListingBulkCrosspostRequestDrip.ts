import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkCrosspostRequestDrip {
  perDay: number;
  startAt: string;
  tz?: string;
  /**
   * HH:MM times of the day in tz the day's listings spread across (shared listing-schedule.ts scheduleRunTimes).
   */
  times?: Array<string>;
}

export function CreateListingBulkCrosspostRequestDripFromJSON(json: any): CreateListingBulkCrosspostRequestDrip {
  return CreateListingBulkCrosspostRequestDripFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostRequestDripFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostRequestDrip {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'perDay': json['perDay'],
    'startAt': json['startAt'],
    'tz': !exists(json, 'tz') ? undefined : json['tz'],
    'times': !exists(json, 'times') ? undefined : json['times'],
  };
}

export function CreateListingBulkCrosspostRequestDripToJSON(value?: CreateListingBulkCrosspostRequestDrip | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'perDay': value.perDay,
    'startAt': value.startAt,
    'tz': value.tz,
    'times': value.times,
  };
}

