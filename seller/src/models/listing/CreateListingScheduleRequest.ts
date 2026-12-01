import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingScheduleRequest {
  ids: Array<string>;
  verb?: CreateListingScheduleRequestVerbEnum;
  mode: CreateListingScheduleRequestModeEnum;
  at?: Date;
  perDay?: number;
  startAt?: Date;
  times?: Array<string>;
  tz?: string;
  platforms?: Array<string>;
  confirmOverFreeQuota?: boolean;
}

export enum CreateListingScheduleRequestVerbEnum {
  Publish = 'publish',
  Delist = 'delist',
  Relist = 'relist'
}/**
*/
export enum CreateListingScheduleRequestModeEnum {
  At = 'at',
  Drip = 'drip'
}

export function CreateListingScheduleRequestFromJSON(json: any): CreateListingScheduleRequest {
  return CreateListingScheduleRequestFromJSONTyped(json, false);
}

export function CreateListingScheduleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingScheduleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
    'verb': !exists(json, 'verb') ? undefined : json['verb'],
    'mode': json['mode'],
    'at': !exists(json, 'at') ? undefined : (new Date(json['at'])),
    'perDay': !exists(json, 'perDay') ? undefined : json['perDay'],
    'startAt': !exists(json, 'startAt') ? undefined : (new Date(json['startAt'])),
    'times': !exists(json, 'times') ? undefined : json['times'],
    'tz': !exists(json, 'tz') ? undefined : json['tz'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'confirmOverFreeQuota': !exists(json, 'confirmOverFreeQuota') ? undefined : json['confirmOverFreeQuota'],
  };
}

export function CreateListingScheduleRequestToJSON(value?: CreateListingScheduleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
    'verb': value.verb,
    'mode': value.mode,
    'at': value.at === undefined ? undefined : (value.at.toISOString()),
    'perDay': value.perDay,
    'startAt': value.startAt === undefined ? undefined : (value.startAt.toISOString()),
    'times': value.times,
    'tz': value.tz,
    'platforms': value.platforms,
    'confirmOverFreeQuota': value.confirmOverFreeQuota,
  };
}

