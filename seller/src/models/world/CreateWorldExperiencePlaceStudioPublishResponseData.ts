import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlacePublishesItem,
  ListWorldExperiencePlacePublishesItemFromJSON,
  ListWorldExperiencePlacePublishesItemFromJSONTyped,
  ListWorldExperiencePlacePublishesItemToJSON,
} from './ListWorldExperiencePlacePublishesItem.ts';

export interface CreateWorldExperiencePlaceStudioPublishResponseData {
  publish: ListWorldExperiencePlacePublishesItem;
  next: string;
  studioUrl: string;
}

export function CreateWorldExperiencePlaceStudioPublishResponseDataFromJSON(json: any): CreateWorldExperiencePlaceStudioPublishResponseData {
  return CreateWorldExperiencePlaceStudioPublishResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioPublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPublishResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'publish': ListWorldExperiencePlacePublishesItemFromJSON(json['publish']),
    'next': json['next'],
    'studioUrl': json['studioUrl'],
  };
}

export function CreateWorldExperiencePlaceStudioPublishResponseDataToJSON(value?: CreateWorldExperiencePlaceStudioPublishResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'publish': ListWorldExperiencePlacePublishesItemToJSON(value.publish),
    'next': value.next,
    'studioUrl': value.studioUrl,
  };
}

