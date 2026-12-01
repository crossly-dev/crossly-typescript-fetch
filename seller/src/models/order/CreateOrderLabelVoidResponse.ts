import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderLabelVoidResponseTracking,
  CreateOrderLabelVoidResponseTrackingFromJSON,
  CreateOrderLabelVoidResponseTrackingFromJSONTyped,
  CreateOrderLabelVoidResponseTrackingToJSON,
} from './CreateOrderLabelVoidResponseTracking.ts';

export interface CreateOrderLabelVoidResponse {
  orderId: string;
  /**
   * False on a repeat call: the label had already been voided.
   */
  alreadyVoided: boolean;
  /**
   * Credited back to the shipping wallet, in CENTS, markup included. 0 while the credit is held.
   */
  refundedCents: number;
  /**
   * Owed back to the shipping wallet but held (pending), in CENTS, markup included: not in the balance yet.
   */
  refundPendingCents: number;
  /**
   * The order's status now: needs_fulfillment for an order that was waiting
   * on the label; a cancelled order's label is refunded and it stays cancelled.
   */
  status: string;
  voidedTrackingNumber?: string | null;
  tracking: CreateOrderLabelVoidResponseTracking;
}

export function CreateOrderLabelVoidResponseFromJSON(json: any): CreateOrderLabelVoidResponse {
  return CreateOrderLabelVoidResponseFromJSONTyped(json, false);
}

export function CreateOrderLabelVoidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelVoidResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'alreadyVoided': json['alreadyVoided'],
    'refundedCents': json['refundedCents'],
    'refundPendingCents': json['refundPendingCents'],
    'status': json['status'],
    'voidedTrackingNumber': !exists(json, 'voidedTrackingNumber') ? undefined : json['voidedTrackingNumber'],
    'tracking': CreateOrderLabelVoidResponseTrackingFromJSON(json['tracking']),
  };
}

export function CreateOrderLabelVoidResponseToJSON(value?: CreateOrderLabelVoidResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'alreadyVoided': value.alreadyVoided,
    'refundedCents': value.refundedCents,
    'refundPendingCents': value.refundPendingCents,
    'status': value.status,
    'voidedTrackingNumber': value.voidedTrackingNumber,
    'tracking': CreateOrderLabelVoidResponseTrackingToJSON(value.tracking),
  };
}

