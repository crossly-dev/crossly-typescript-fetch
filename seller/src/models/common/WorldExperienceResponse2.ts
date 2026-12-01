import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlacePublishesItem,
  ListWorldExperiencePlacePublishesItemFromJSON,
  ListWorldExperiencePlacePublishesItemFromJSONTyped,
  ListWorldExperiencePlacePublishesItemToJSON,
} from '../world/ListWorldExperiencePlacePublishesItem.ts';

export interface WorldExperienceResponse2 {
  data: ListWorldExperiencePlacePublishesItem;
}

export function WorldExperienceResponse2FromJSON(json: any): WorldExperienceResponse2 {
  return WorldExperienceResponse2FromJSONTyped(json, false);
}

export function WorldExperienceResponse2FromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceResponse2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperiencePlacePublishesItemFromJSON(json['data']),
  };
}

export function WorldExperienceResponse2ToJSON(value?: WorldExperienceResponse2 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperiencePlacePublishesItemToJSON(value.data),
  };
}

