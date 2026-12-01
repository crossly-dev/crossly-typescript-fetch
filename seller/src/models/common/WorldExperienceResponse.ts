import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencesItem,
  ListWorldExperiencesItemFromJSON,
  ListWorldExperiencesItemFromJSONTyped,
  ListWorldExperiencesItemToJSON,
} from '../world/ListWorldExperiencesItem.ts';

export interface WorldExperienceResponse {
  data: ListWorldExperiencesItem;
}

export function WorldExperienceResponseFromJSON(json: any): WorldExperienceResponse {
  return WorldExperienceResponseFromJSONTyped(json, false);
}

export function WorldExperienceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperiencesItemFromJSON(json['data']),
  };
}

export function WorldExperienceResponseToJSON(value?: WorldExperienceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperiencesItemToJSON(value.data),
  };
}

