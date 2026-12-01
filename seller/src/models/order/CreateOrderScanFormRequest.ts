import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderScanFormRequest {
  /**
   * Omit for every label not yet on a form.
   */
  orderIds?: Array<string>;
  shipDate?: string;
}

export function CreateOrderScanFormRequestFromJSON(json: any): CreateOrderScanFormRequest {
  return CreateOrderScanFormRequestFromJSONTyped(json, false);
}

export function CreateOrderScanFormRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderScanFormRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': !exists(json, 'orderIds') ? undefined : json['orderIds'],
    'shipDate': !exists(json, 'shipDate') ? undefined : json['shipDate'],
  };
}

export function CreateOrderScanFormRequestToJSON(value?: CreateOrderScanFormRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'shipDate': value.shipDate,
  };
}

