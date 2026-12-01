import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlacesItem,
  ListWorldExperiencePlacesItemFromJSON,
  ListWorldExperiencePlacesItemFromJSONTyped,
  ListWorldExperiencePlacesItemToJSON,
} from '../world/ListWorldExperiencePlacesItem.ts';

export interface WorldExperiencePlaceResponse {
  data: ListWorldExperiencePlacesItem;
}

export function WorldExperiencePlaceResponseFromJSON(json: any): WorldExperiencePlaceResponse {
  return WorldExperiencePlaceResponseFromJSONTyped(json, false);
}

export function WorldExperiencePlaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperiencePlaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperiencePlacesItemFromJSON(json['data']),
  };
}

export function WorldExperiencePlaceResponseToJSON(value?: WorldExperiencePlaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperiencePlacesItemToJSON(value.data),
  };
}

