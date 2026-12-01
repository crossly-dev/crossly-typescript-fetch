import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldRatingQuestionnaireResponseDataMatureRulesRegions,
  GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSON,
  GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSONTyped,
  GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsToJSON,
} from './GetWorldRatingQuestionnaireResponseDataMatureRulesRegions.ts';

export interface GetWorldRatingQuestionnaireResponseDataMatureRules {
  requires: Array<string>;
  humanReview: string;
  regions: Array<GetWorldRatingQuestionnaireResponseDataMatureRulesRegions>;
}

export function GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSON(json: any): GetWorldRatingQuestionnaireResponseDataMatureRules {
  return GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSONTyped(json, false);
}

export function GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRatingQuestionnaireResponseDataMatureRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requires': json['requires'],
    'humanReview': json['humanReview'],
    'regions': ((json['regions'] as Array<any>).map(GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsFromJSON)),
  };
}

export function GetWorldRatingQuestionnaireResponseDataMatureRulesToJSON(value?: GetWorldRatingQuestionnaireResponseDataMatureRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requires': value.requires,
    'humanReview': value.humanReview,
    'regions': ((value.regions as Array<any>).map(GetWorldRatingQuestionnaireResponseDataMatureRulesRegionsToJSON)),
  };
}

