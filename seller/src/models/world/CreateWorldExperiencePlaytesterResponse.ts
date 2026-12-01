import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlaytestersItem,
  ListWorldExperiencePlaytestersItemFromJSON,
  ListWorldExperiencePlaytestersItemFromJSONTyped,
  ListWorldExperiencePlaytestersItemToJSON,
} from './ListWorldExperiencePlaytestersItem.ts';

export interface CreateWorldExperiencePlaytesterResponse {
  data: ListWorldExperiencePlaytestersItem;
}

export function CreateWorldExperiencePlaytesterResponseFromJSON(json: any): CreateWorldExperiencePlaytesterResponse {
  return CreateWorldExperiencePlaytesterResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaytesterResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaytesterResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperiencePlaytestersItemFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaytesterResponseToJSON(value?: CreateWorldExperiencePlaytesterResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperiencePlaytestersItemToJSON(value.data),
  };
}

