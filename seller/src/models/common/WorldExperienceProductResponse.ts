import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceProductsItem,
  ListWorldExperienceProductsItemFromJSON,
  ListWorldExperienceProductsItemFromJSONTyped,
  ListWorldExperienceProductsItemToJSON,
} from '../world/ListWorldExperienceProductsItem.ts';

export interface WorldExperienceProductResponse {
  data: ListWorldExperienceProductsItem;
}

export function WorldExperienceProductResponseFromJSON(json: any): WorldExperienceProductResponse {
  return WorldExperienceProductResponseFromJSONTyped(json, false);
}

export function WorldExperienceProductResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceProductResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceProductsItemFromJSON(json['data']),
  };
}

export function WorldExperienceProductResponseToJSON(value?: WorldExperienceProductResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceProductsItemToJSON(value.data),
  };
}

