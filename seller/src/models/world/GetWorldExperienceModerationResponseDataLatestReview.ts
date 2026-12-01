import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceModerationResponseDataLatestReview {
  requestId: string;
  state: string;
  lane?: string | null;
  reviewNote?: string | null;
  decidedAt?: string | null;
}

export function GetWorldExperienceModerationResponseDataLatestReviewFromJSON(json: any): GetWorldExperienceModerationResponseDataLatestReview {
  return GetWorldExperienceModerationResponseDataLatestReviewFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseDataLatestReviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataLatestReview {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requestId': json['requestId'],
    'state': json['state'],
    'lane': !exists(json, 'lane') ? undefined : json['lane'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function GetWorldExperienceModerationResponseDataLatestReviewToJSON(value?: GetWorldExperienceModerationResponseDataLatestReview | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requestId': value.requestId,
    'state': value.state,
    'lane': value.lane,
    'reviewNote': value.reviewNote,
    'decidedAt': value.decidedAt,
  };
}

