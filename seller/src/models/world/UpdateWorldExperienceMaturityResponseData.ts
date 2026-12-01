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

export interface UpdateWorldExperienceMaturityResponseData {
  questions: Array<GetWorldExperienceMaturityResponseDataQuestions>;
  answers?: ListWorldExperiencePlacePublishesItemRatingAnswers | null;
  published: GetWorldExperienceMaturityResponseDataPublished;
  pending?: GetWorldExperienceMaturityResponseDataPending | null;
  takesEffect: UpdateWorldExperienceMaturityResponseDataTakesEffectEnum;
}

export enum UpdateWorldExperienceMaturityResponseDataTakesEffectEnum {
  Now = 'now',
  NextPublish = 'next_publish'
}

export function UpdateWorldExperienceMaturityResponseDataFromJSON(json: any): UpdateWorldExperienceMaturityResponseData {
  return UpdateWorldExperienceMaturityResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldExperienceMaturityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceMaturityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'questions': ((json['questions'] as Array<any>).map(GetWorldExperienceMaturityResponseDataQuestionsFromJSON)),
    'answers': !exists(json, 'answers') ? undefined : ListWorldExperiencePlacePublishesItemRatingAnswersFromJSON(json['answers']),
    'published': GetWorldExperienceMaturityResponseDataPublishedFromJSON(json['published']),
    'pending': !exists(json, 'pending') ? undefined : GetWorldExperienceMaturityResponseDataPendingFromJSON(json['pending']),
    'takesEffect': json['takesEffect'],
  };
}

export function UpdateWorldExperienceMaturityResponseDataToJSON(value?: UpdateWorldExperienceMaturityResponseData | null): any {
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
    'takesEffect': value.takesEffect,
  };
}

