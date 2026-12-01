import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldRatingComputeResponseDataAnswers,
  CreateWorldRatingComputeResponseDataAnswersFromJSON,
  CreateWorldRatingComputeResponseDataAnswersFromJSONTyped,
  CreateWorldRatingComputeResponseDataAnswersToJSON,
} from './CreateWorldRatingComputeResponseDataAnswers.ts';

export interface CreateWorldRatingComputeResponseData {
  /**
   * null = the answers include something never allowed on Crossly (see `refused`).
   */
  rating?: CreateWorldRatingComputeResponseDataRatingEnum;
  /**
   * Why the rating is what it is (each answer that raised it).
   */
  reasons: Array<string>;
  /**
   * Answers that can never be published, at any rating.
   */
  refused: Array<string>;
  /**
   * Content descriptors shown on every surface next to the badge (IARC style).
   */
  descriptors: Array<string>;
  /**
   * Interactive elements shown next to the rating (IARC interactive elements).
   */
  notices: Array<string>;
  answers: CreateWorldRatingComputeResponseDataAnswers;
}

export enum CreateWorldRatingComputeResponseDataRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}

export function CreateWorldRatingComputeResponseDataFromJSON(json: any): CreateWorldRatingComputeResponseData {
  return CreateWorldRatingComputeResponseDataFromJSONTyped(json, false);
}

export function CreateWorldRatingComputeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldRatingComputeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rating': !exists(json, 'rating') ? undefined : json['rating'],
    'reasons': json['reasons'],
    'refused': json['refused'],
    'descriptors': json['descriptors'],
    'notices': json['notices'],
    'answers': CreateWorldRatingComputeResponseDataAnswersFromJSON(json['answers']),
  };
}

export function CreateWorldRatingComputeResponseDataToJSON(value?: CreateWorldRatingComputeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rating': value.rating,
    'reasons': value.reasons,
    'refused': value.refused,
    'descriptors': value.descriptors,
    'notices': value.notices,
    'answers': CreateWorldRatingComputeResponseDataAnswersToJSON(value.answers),
  };
}

