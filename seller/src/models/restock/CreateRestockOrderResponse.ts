import { exists, mapValues } from '../../runtime.ts';
import {
  ListRestockOrdersItem,
  ListRestockOrdersItemFromJSON,
  ListRestockOrdersItemFromJSONTyped,
  ListRestockOrdersItemToJSON,
} from './ListRestockOrdersItem.ts';

export interface CreateRestockOrderResponse {
  data: ListRestockOrdersItem;
}

export function CreateRestockOrderResponseFromJSON(json: any): CreateRestockOrderResponse {
  return CreateRestockOrderResponseFromJSONTyped(json, false);
}

export function CreateRestockOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListRestockOrdersItemFromJSON(json['data']),
  };
}

export function CreateRestockOrderResponseToJSON(value?: CreateRestockOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListRestockOrdersItemToJSON(value.data),
  };
}

