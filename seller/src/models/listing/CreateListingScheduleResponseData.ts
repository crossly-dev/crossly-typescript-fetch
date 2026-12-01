import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingScheduleResponseDataSkipped,
  CreateListingScheduleResponseDataSkippedFromJSON,
  CreateListingScheduleResponseDataSkippedFromJSONTyped,
  CreateListingScheduleResponseDataSkippedToJSON,
} from './CreateListingScheduleResponseDataSkipped.ts';

export interface CreateListingScheduleResponseData {
  verb: CreateListingScheduleResponseDataVerbEnum;
  /**
   * Listings booked (or moved).
   */
  scheduled: number;
  /**
   * Listings left out, with why.
   */
  skipped: Array<CreateListingScheduleResponseDataSkipped>;
  firstAt?: string | null;
  lastAt?: string | null;
  /**
   * Days the booking spans (1 for mode 'at').
   */
  days: number;
  message: string;
}

export enum CreateListingScheduleResponseDataVerbEnum {
  Relist = 'relist',
  Delist = 'delist',
  Publish = 'publish'
}

export function CreateListingScheduleResponseDataFromJSON(json: any): CreateListingScheduleResponseData {
  return CreateListingScheduleResponseDataFromJSONTyped(json, false);
}

export function CreateListingScheduleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingScheduleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verb': json['verb'],
    'scheduled': json['scheduled'],
    'skipped': ((json['skipped'] as Array<any>).map(CreateListingScheduleResponseDataSkippedFromJSON)),
    'firstAt': !exists(json, 'firstAt') ? undefined : json['firstAt'],
    'lastAt': !exists(json, 'lastAt') ? undefined : json['lastAt'],
    'days': json['days'],
    'message': json['message'],
  };
}

export function CreateListingScheduleResponseDataToJSON(value?: CreateListingScheduleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verb': value.verb,
    'scheduled': value.scheduled,
    'skipped': ((value.skipped as Array<any>).map(CreateListingScheduleResponseDataSkippedToJSON)),
    'firstAt': value.firstAt,
    'lastAt': value.lastAt,
    'days': value.days,
    'message': value.message,
  };
}

