import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldContestsItem,
  ListWorldContestsItemFromJSON,
  ListWorldContestsItemFromJSONTyped,
  ListWorldContestsItemToJSON,
} from './ListWorldContestsItem.ts';

export interface CreateWorldContestResponse {
  data: ListWorldContestsItem;
}

export function CreateWorldContestResponseFromJSON(json: any): CreateWorldContestResponse {
  return CreateWorldContestResponseFromJSONTyped(json, false);
}

export function CreateWorldContestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldContestsItemFromJSON(json['data']),
  };
}

export function CreateWorldContestResponseToJSON(value?: CreateWorldContestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldContestsItemToJSON(value.data),
  };
}

