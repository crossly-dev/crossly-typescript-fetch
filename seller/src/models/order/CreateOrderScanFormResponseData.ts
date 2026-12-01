import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderScanFormsItem,
  ListOrderScanFormsItemFromJSON,
  ListOrderScanFormsItemFromJSONTyped,
  ListOrderScanFormsItemToJSON,
} from './ListOrderScanFormsItem.ts';

export interface CreateOrderScanFormResponseData {
  manifests: Array<ListOrderScanFormsItem>;
  skipped: number;
}

export function CreateOrderScanFormResponseDataFromJSON(json: any): CreateOrderScanFormResponseData {
  return CreateOrderScanFormResponseDataFromJSONTyped(json, false);
}

export function CreateOrderScanFormResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderScanFormResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'manifests': ((json['manifests'] as Array<any>).map(ListOrderScanFormsItemFromJSON)),
    'skipped': json['skipped'],
  };
}

export function CreateOrderScanFormResponseDataToJSON(value?: CreateOrderScanFormResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'manifests': ((value.manifests as Array<any>).map(ListOrderScanFormsItemToJSON)),
    'skipped': value.skipped,
  };
}

