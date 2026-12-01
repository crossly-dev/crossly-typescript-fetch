import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStaffReputationResponseDataRatings {
  shiftId: string;
  shiftTitle: string;
  at: string;
  mean: number;
  scores: { [key: string]: any; };
  comment?: string | null;
  /**
   * The rater's display name (public employees are named; nothing else about them).
   */
  by: string;
}

export function GetWorldStaffReputationResponseDataRatingsFromJSON(json: any): GetWorldStaffReputationResponseDataRatings {
  return GetWorldStaffReputationResponseDataRatingsFromJSONTyped(json, false);
}

export function GetWorldStaffReputationResponseDataRatingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffReputationResponseDataRatings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shiftId': json['shiftId'],
    'shiftTitle': json['shiftTitle'],
    'at': json['at'],
    'mean': json['mean'],
    'scores': json['scores'],
    'comment': !exists(json, 'comment') ? undefined : json['comment'],
    'by': json['by'],
  };
}

export function GetWorldStaffReputationResponseDataRatingsToJSON(value?: GetWorldStaffReputationResponseDataRatings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shiftId': value.shiftId,
    'shiftTitle': value.shiftTitle,
    'at': value.at,
    'mean': value.mean,
    'scores': value.scores,
    'comment': value.comment,
    'by': value.by,
  };
}

