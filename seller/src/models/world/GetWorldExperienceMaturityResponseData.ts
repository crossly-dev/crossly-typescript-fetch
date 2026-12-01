import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceMaturityResponseDataPending,
  GetWorldExperienceMaturityResponseDataPendingFromJSON,
  GetWorldExperienceMaturityResponseDataPendingFromJSONTyped,
  GetWorldExperienceMaturityResponseDataPendingToJSON,
} from './GetWorldExperienceMaturityResponseDataPending.ts';
import {
  GetWorldExperienceMaturityResponseDataPublished,
  GetWorldExperienceMaturityResponseDataPublishedFromJSON,
  GetWorldExperienceMaturityResponseDataPublishedFromJSONTyped,
  GetWorldExperienceMaturityResponseDataPublishedToJSON,
} from './GetWorldExperienceMaturityResponseDataPublished.ts';
import {
  GetWorldExperienceMaturityResponseDataQuestions,
  GetWorldExperienceMaturityResponseDataQuestionsFromJSON,
  GetWorldExperienceMaturityResponseDataQuestionsFromJSONTyped,
  GetWorldExperienceMaturityResponseDataQuestionsToJSON,
} from './GetWorldExperienceMaturityResponseDataQuestions.ts';
import {
  ListWorldExperiencePlacePublishesItemRatingAnswers,
  ListWorldExperiencePlacePublishesItemRatingAnswersFromJSON,
  ListWorldExperiencePlacePublishesItemRatingAnswersFromJSONTyped,
  ListWorldExperiencePlacePublishesItemRatingAnswersToJSON,
} from './ListWorldExperiencePlacePublishesItemRatingAnswers.ts';

export interface GetWorldExperienceMaturityResponseData {
  questions: Array<GetWorldExperienceMaturityResponseDataQuestions>;
  answers?: ListWorldExperiencePlacePublishesItemRatingAnswers | null;
  published: GetWorldExperienceMaturityResponseDataPublished;
  pending?: GetWorldExperienceMaturityResponseDataPending | null;
}

export function GetWorldExperienceMaturityResponseDataFromJSON(json: any): GetWorldExperienceMaturityResponseData {
  return GetWorldExperienceMaturityResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceMaturityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMaturityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'questions': ((json['questions'] as Array<any>).map(GetWorldExperienceMaturityResponseDataQuestionsFromJSON)),
    'answers': !exists(json, 'answers') ? undefined : ListWorldExperiencePlacePublishesItemRatingAnswersFromJSON(json['answers']),
    'published': GetWorldExperienceMaturityResponseDataPublishedFromJSON(json['published']),
    'pending': !exists(json, 'pending') ? undefined : GetWorldExperienceMaturityResponseDataPendingFromJSON(json['pending']),
  };
}

export function GetWorldExperienceMaturityResponseDataToJSON(value?: GetWorldExperienceMaturityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'questions': ((value.questions as Array<any>).map(GetWorldExperienceMaturityResponseDataQuestionsToJSON)),
    'answers': ListWorldExperiencePlacePublishesItemRatingAnswersToJSON(value.answers),
    'published': GetWorldExperienceMaturityResponseDataPublishedToJSON(value.published),
    'pending': GetWorldExperienceMaturityResponseDataPendingToJSON(value.pending),
  };
}

