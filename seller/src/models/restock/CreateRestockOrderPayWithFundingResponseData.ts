import { exists, mapValues } from '../../runtime.ts';
import {
  ListRestockOrdersItem,
  ListRestockOrdersItemFromJSON,
  ListRestockOrdersItemFromJSONTyped,
  ListRestockOrdersItemToJSON,
} from './ListRestockOrdersItem.ts';

export interface CreateRestockOrderPayWithFundingResponseData {
  order: ListRestockOrdersItem;
  /**
   * The funding draw (the funding service's own shape): `stage` says paid out now or awaiting approval.
   */
  draw: { [key: string]: any; };
  duplicate: boolean;
}

export function CreateRestockOrderPayWithFundingResponseDataFromJSON(json: any): CreateRestockOrderPayWithFundingResponseData {
  return CreateRestockOrderPayWithFundingResponseDataFromJSONTyped(json, false);
}

export function CreateRestockOrderPayWithFundingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderPayWithFundingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': ListRestockOrdersItemFromJSON(json['order']),
    'draw': json['draw'],
    'duplicate': json['duplicate'],
  };
}

export function CreateRestockOrderPayWithFundingResponseDataToJSON(value?: CreateRestockOrderPayWithFundingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': ListRestockOrdersItemToJSON(value.order),
    'draw': value.draw,
    'duplicate': value.duplicate,
  };
}

