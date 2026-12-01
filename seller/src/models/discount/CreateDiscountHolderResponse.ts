import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountHoldersItem,
  ListDiscountHoldersItemFromJSON,
  ListDiscountHoldersItemFromJSONTyped,
  ListDiscountHoldersItemToJSON,
} from './ListDiscountHoldersItem.ts';

export interface CreateDiscountHolderResponse {
  data: ListDiscountHoldersItem;
}

export function CreateDiscountHolderResponseFromJSON(json: any): CreateDiscountHolderResponse {
  return CreateDiscountHolderResponseFromJSONTyped(json, false);
}

export function CreateDiscountHolderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountHolderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListDiscountHoldersItemFromJSON(json['data']),
  };
}

export function CreateDiscountHolderResponseToJSON(value?: CreateDiscountHolderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListDiscountHoldersItemToJSON(value.data),
  };
}

