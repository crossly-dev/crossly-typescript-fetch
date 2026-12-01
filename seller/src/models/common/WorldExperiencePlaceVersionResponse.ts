import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlaceVersionsItem,
  ListWorldExperiencePlaceVersionsItemFromJSON,
  ListWorldExperiencePlaceVersionsItemFromJSONTyped,
  ListWorldExperiencePlaceVersionsItemToJSON,
} from '../world/ListWorldExperiencePlaceVersionsItem.ts';

export interface WorldExperiencePlaceVersionResponse {
  data: ListWorldExperiencePlaceVersionsItem;
}

export function WorldExperiencePlaceVersionResponseFromJSON(json: any): WorldExperiencePlaceVersionResponse {
  return WorldExperiencePlaceVersionResponseFromJSONTyped(json, false);
}

export function WorldExperiencePlaceVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperiencePlaceVersionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperiencePlaceVersionsItemFromJSON(json['data']),
  };
}

export function WorldExperiencePlaceVersionResponseToJSON(value?: WorldExperiencePlaceVersionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperiencePlaceVersionsItemToJSON(value.data),
  };
}

