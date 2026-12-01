import { exists, mapValues } from '../../runtime.ts';
export interface UpdateOrderRequest {
  notes?: string;
  trackingNumber?: string;
  carrier?: string;
  status?: UpdateOrderRequestStatusEnum;
  /**
   * What the seller paid for postage they bought themselves (dollars), with
   * the tracking number it belongs to — or alone, to correct the cost on the
   * order's tracking. Recorded on the parcel and counted as cost of sale
   * (services/orders/shipments.ts recordManualShipment).
   */
  labelCost?: number;
}

export enum UpdateOrderRequestStatusEnum {
  NeedsFulfillment = 'needs_fulfillment',
  Completed = 'completed',
  Refunded = 'refunded',
  Shipped = 'shipped',
  Delivered = 'delivered',
  Disputed = 'disputed',
  LabelPurchased = 'label_purchased',
  InTransit = 'in_transit'
}

export function UpdateOrderRequestFromJSON(json: any): UpdateOrderRequest {
  return UpdateOrderRequestFromJSONTyped(json, false);
}

export function UpdateOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'labelCost': !exists(json, 'labelCost') ? undefined : json['labelCost'],
  };
}

export function UpdateOrderRequestToJSON(value?: UpdateOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'notes': value.notes,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'status': value.status,
    'labelCost': value.labelCost,
  };
}

