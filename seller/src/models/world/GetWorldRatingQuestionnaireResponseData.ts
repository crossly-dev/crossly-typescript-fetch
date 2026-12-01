import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceMaturityResponseDataQuestions,
  GetWorldExperienceMaturityResponseDataQuestionsFromJSON,
  GetWorldExperienceMaturityResponseDataQuestionsFromJSONTyped,
  GetWorldExperienceMaturityResponseDataQuestionsToJSON,
} from './GetWorldExperienceMaturityResponseDataQuestions.ts';
import {
  GetWorldRatingQuestionnaireResponseDataMatureRules,
  GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSON,
  GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSONTyped,
  GetWorldRatingQuestionnaireResponseDataMatureRulesToJSON,
} from './GetWorldRatingQuestionnaireResponseDataMatureRules.ts';
import {
  GetWorldRatingQuestionnaireResponseDataRatings,
  GetWorldRatingQuestionnaireResponseDataRatingsFromJSON,
  GetWorldRatingQuestionnaireResponseDataRatingsFromJSONTyped,
  GetWorldRatingQuestionnaireResponseDataRatingsToJSON,
} from './GetWorldRatingQuestionnaireResponseDataRatings.ts';

export interface GetWorldRatingQuestionnaireResponseData {
  version: number;
  ratings: Array<GetWorldRatingQuestionnaireResponseDataRatings>;
  questions: Array<GetWorldExperienceMaturityResponseDataQuestions>;
  neverAllowed: Array<string>;
  matureRules: GetWorldRatingQuestionnaireResponseDataMatureRules;
}

export function GetWorldRatingQuestionnaireResponseDataFromJSON(json: any): GetWorldRatingQuestionnaireResponseData {
  return GetWorldRatingQuestionnaireResponseDataFromJSONTyped(json, false);
}

export function GetWorldRatingQuestionnaireResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRatingQuestionnaireResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'ratings': ((json['ratings'] as Array<any>).map(GetWorldRatingQuestionnaireResponseDataRatingsFromJSON)),
    'questions': ((json['questions'] as Array<any>).map(GetWorldExperienceMaturityResponseDataQuestionsFromJSON)),
    'neverAllowed': json['neverAllowed'],
    'matureRules': GetWorldRatingQuestionnaireResponseDataMatureRulesFromJSON(json['matureRules']),
  };
}

export function GetWorldRatingQuestionnaireResponseDataToJSON(value?: GetWorldRatingQuestionnaireResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'ratings': ((value.ratings as Array<any>).map(GetWorldRatingQuestionnaireResponseDataRatingsToJSON)),
    'questions': ((value.questions as Array<any>).map(GetWorldExperienceMaturityResponseDataQuestionsToJSON)),
    'neverAllowed': value.neverAllowed,
    'matureRules': GetWorldRatingQuestionnaireResponseDataMatureRulesToJSON(value.matureRules),
  };
}

