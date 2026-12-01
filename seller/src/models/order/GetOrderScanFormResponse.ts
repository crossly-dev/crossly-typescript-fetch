import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderScanFormsItem,
  ListOrderScanFormsItemFromJSON,
  ListOrderScanFormsItemFromJSONTyped,
  ListOrderScanFormsItemToJSON,
} from './ListOrderScanFormsItem.ts';

export interface GetOrderScanFormResponse {
  data: ListOrderScanFormsItem;
}

export function GetOrderScanFormResponseFromJSON(json: any): GetOrderScanFormResponse {
  return GetOrderScanFormResponseFromJSONTyped(json, false);
}

export function GetOrderScanFormResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderScanFormResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListOrderScanFormsItemFromJSON(json['data']),
  };
}

export function GetOrderScanFormResponseToJSON(value?: GetOrderScanFormResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListOrderScanFormsItemToJSON(value.data),
  };
}

