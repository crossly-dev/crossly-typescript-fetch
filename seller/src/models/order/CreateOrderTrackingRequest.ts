import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderTrackingRequest {
  trackingNumber: string;
  carrier: string;
  /**
   * What the seller paid for this postage (dollars), counted as cost of sale.
   */
  labelCost?: number;
}

export function CreateOrderTrackingRequestFromJSON(json: any): CreateOrderTrackingRequest {
  return CreateOrderTrackingRequestFromJSONTyped(json, false);
}

export function CreateOrderTrackingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderTrackingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trackingNumber': json['trackingNumber'],
    'carrier': json['carrier'],
    'labelCost': !exists(json, 'labelCost') ? undefined : json['labelCost'],
  };
}

export function CreateOrderTrackingRequestToJSON(value?: CreateOrderTrackingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'labelCost': value.labelCost,
  };
}

