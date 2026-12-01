import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencesItem,
  ListWorldExperiencesItemFromJSON,
  ListWorldExperiencesItemFromJSONTyped,
  ListWorldExperiencesItemToJSON,
} from './ListWorldExperiencesItem.ts';

export interface DeleteWorldExperienceResponseData {
  experience: ListWorldExperiencesItem;
  deletedAt: string;
  restorableUntil: string;
  subscriptionsStopped: number;
}

export function DeleteWorldExperienceResponseDataFromJSON(json: any): DeleteWorldExperienceResponseData {
  return DeleteWorldExperienceResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldExperienceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experience': ListWorldExperiencesItemFromJSON(json['experience']),
    'deletedAt': json['deletedAt'],
    'restorableUntil': json['restorableUntil'],
    'subscriptionsStopped': json['subscriptionsStopped'],
  };
}

export function DeleteWorldExperienceResponseDataToJSON(value?: DeleteWorldExperienceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experience': ListWorldExperiencesItemToJSON(value.experience),
    'deletedAt': value.deletedAt,
    'restorableUntil': value.restorableUntil,
    'subscriptionsStopped': value.subscriptionsStopped,
  };
}

