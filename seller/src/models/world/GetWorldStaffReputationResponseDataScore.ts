import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStaffReputationResponseDataScore {
  /**
   * 1.0 .. 5.0, one decimal.
   */
  stars: number;
  /**
   * The same in tenths (the unit postings store `min_worker_rep` in).
   */
  tenths: number;
  count: number;
  /**
   * True while too few ratings exist to say much ("New").
   */
  isNew: boolean;
}

export function GetWorldStaffReputationResponseDataScoreFromJSON(json: any): GetWorldStaffReputationResponseDataScore {
  return GetWorldStaffReputationResponseDataScoreFromJSONTyped(json, false);
}

export function GetWorldStaffReputationResponseDataScoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffReputationResponseDataScore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stars': json['stars'],
    'tenths': json['tenths'],
    'count': json['count'],
    'isNew': json['isNew'],
  };
}

export function GetWorldStaffReputationResponseDataScoreToJSON(value?: GetWorldStaffReputationResponseDataScore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stars': value.stars,
    'tenths': value.tenths,
    'count': value.count,
    'isNew': value.isNew,
  };
}

