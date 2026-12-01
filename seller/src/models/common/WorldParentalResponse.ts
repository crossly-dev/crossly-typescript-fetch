import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldParentalChildrenItem,
  ListWorldParentalChildrenItemFromJSON,
  ListWorldParentalChildrenItemFromJSONTyped,
  ListWorldParentalChildrenItemToJSON,
} from '../world/ListWorldParentalChildrenItem.ts';

export interface WorldParentalResponse {
  data: ListWorldParentalChildrenItem;
}

export function WorldParentalResponseFromJSON(json: any): WorldParentalResponse {
  return WorldParentalResponseFromJSONTyped(json, false);
}

export function WorldParentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldParentalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldParentalChildrenItemFromJSON(json['data']),
  };
}

export function WorldParentalResponseToJSON(value?: WorldParentalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldParentalChildrenItemToJSON(value.data),
  };
}

