import { exists, mapValues } from '../../runtime.ts';
/**
 * Answers saved here that take effect with the next reviewed publish.
 */
export interface GetWorldExperienceMaturityResponseDataPending {
  rating?: GetWorldExperienceMaturityResponseDataPendingRatingEnum;
  descriptors: Array<string>;
}

export enum GetWorldExperienceMaturityResponseDataPendingRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}

export function GetWorldExperienceMaturityResponseDataPendingFromJSON(json: any): GetWorldExperienceMaturityResponseDataPending {
  return GetWorldExperienceMaturityResponseDataPendingFromJSONTyped(json, false);
}

export function GetWorldExperienceMaturityResponseDataPendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMaturityResponseDataPending {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rating': !exists(json, 'rating') ? undefined : json['rating'],
    'descriptors': json['descriptors'],
  };
}

export function GetWorldExperienceMaturityResponseDataPendingToJSON(value?: GetWorldExperienceMaturityResponseDataPending | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rating': value.rating,
    'descriptors': value.descriptors,
  };
}

