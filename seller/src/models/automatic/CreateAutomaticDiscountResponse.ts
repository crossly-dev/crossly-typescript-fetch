import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomaticDiscountsItem,
  ListAutomaticDiscountsItemFromJSON,
  ListAutomaticDiscountsItemFromJSONTyped,
  ListAutomaticDiscountsItemToJSON,
} from './ListAutomaticDiscountsItem.ts';

export interface CreateAutomaticDiscountResponse {
  data: ListAutomaticDiscountsItem;
}

export function CreateAutomaticDiscountResponseFromJSON(json: any): CreateAutomaticDiscountResponse {
  return CreateAutomaticDiscountResponseFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListAutomaticDiscountsItemFromJSON(json['data']),
  };
}

export function CreateAutomaticDiscountResponseToJSON(value?: CreateAutomaticDiscountResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListAutomaticDiscountsItemToJSON(value.data),
  };
}

