import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingScheduleResponseDataSkipped {
  listingId: string;
  reason: CreateListingScheduleResponseDataSkippedReasonEnum;
}

export enum CreateListingScheduleResponseDataSkippedReasonEnum {
  NotFound = 'not_found',
  NoPlatforms = 'no_platforms',
  NotLive = 'not_live',
  OverCap = 'over_cap'
}

export function CreateListingScheduleResponseDataSkippedFromJSON(json: any): CreateListingScheduleResponseDataSkipped {
  return CreateListingScheduleResponseDataSkippedFromJSONTyped(json, false);
}

export function CreateListingScheduleResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingScheduleResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'reason': json['reason'],
  };
}

export function CreateListingScheduleResponseDataSkippedToJSON(value?: CreateListingScheduleResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'reason': value.reason,
  };
}

