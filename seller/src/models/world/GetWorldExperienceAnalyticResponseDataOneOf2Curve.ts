import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf2Curve {
  day: number;
  /**
   * Retained share (0..1), or null when the cohorts that reached this day hold fewer than MIN_COHORT players.
   */
  rate?: number | null;
  /**
   * Players in the cohorts that reached this day.
   */
  cohort: number;
  retained: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf2CurveFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf2Curve {
  return GetWorldExperienceAnalyticResponseDataOneOf2CurveFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf2CurveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf2Curve {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'rate': !exists(json, 'rate') ? undefined : json['rate'],
    'cohort': json['cohort'],
    'retained': json['retained'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf2CurveToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf2Curve | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'rate': value.rate,
    'cohort': value.cohort,
    'retained': value.retained,
  };
}

