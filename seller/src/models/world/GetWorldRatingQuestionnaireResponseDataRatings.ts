import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldRatingQuestionnaireResponseDataRatings {
  rating: GetWorldRatingQuestionnaireResponseDataRatingsRatingEnum;
  label: string;
  minAge: number;
}

export enum GetWorldRatingQuestionnaireResponseDataRatingsRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}

export function GetWorldRatingQuestionnaireResponseDataRatingsFromJSON(json: any): GetWorldRatingQuestionnaireResponseDataRatings {
  return GetWorldRatingQuestionnaireResponseDataRatingsFromJSONTyped(json, false);
}

export function GetWorldRatingQuestionnaireResponseDataRatingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRatingQuestionnaireResponseDataRatings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rating': json['rating'],
    'label': json['label'],
    'minAge': json['minAge'],
  };
}

export function GetWorldRatingQuestionnaireResponseDataRatingsToJSON(value?: GetWorldRatingQuestionnaireResponseDataRatings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rating': value.rating,
    'label': value.label,
    'minAge': value.minAge,
  };
}

