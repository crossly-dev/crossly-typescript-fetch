import { exists, mapValues } from '../../runtime.ts';
import {
  GetReturnRefundQuoteResponsePolicy,
  GetReturnRefundQuoteResponsePolicyFromJSON,
  GetReturnRefundQuoteResponsePolicyFromJSONTyped,
  GetReturnRefundQuoteResponsePolicyToJSON,
} from './GetReturnRefundQuoteResponsePolicy.ts';

export interface GetReturnRefundQuoteResponse {
  returnId: string;
  orderId: string;
  policy: GetReturnRefundQuoteResponsePolicy;
  /**
   * Refund-on-receipt already refunded this return.
   */
  refundIssuedAt?: Date | null;
  /**
   * The most the order can ever refund (cents); null while the sale's price is unknown.
   */
  capCents?: number | null;
  /**
   * Refunded already, by any path (cents).
   */
  refundedCents: number;
  /**
   * What is left to refund before the fee (cents); null when the cap is unknown.
   */
  remainingCents?: number | null;
  /**
   * The restocking fee this return keeps, at most what is left (cents).
   */
  restockingFeeCents: number;
  /**
   * What a refund on this return sends back: what is left less the fee (cents); null when the cap is unknown.
   */
  refundCents?: number | null;
}

export function GetReturnRefundQuoteResponseFromJSON(json: any): GetReturnRefundQuoteResponse {
  return GetReturnRefundQuoteResponseFromJSONTyped(json, false);
}

export function GetReturnRefundQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReturnRefundQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnId': json['returnId'],
    'orderId': json['orderId'],
    'policy': GetReturnRefundQuoteResponsePolicyFromJSON(json['policy']),
    'refundIssuedAt': !exists(json, 'refundIssuedAt') ? undefined : (json['refundIssuedAt'] === null ? null : new Date(json['refundIssuedAt'])),
    'capCents': !exists(json, 'capCents') ? undefined : json['capCents'],
    'refundedCents': json['refundedCents'],
    'remainingCents': !exists(json, 'remainingCents') ? undefined : json['remainingCents'],
    'restockingFeeCents': json['restockingFeeCents'],
    'refundCents': !exists(json, 'refundCents') ? undefined : json['refundCents'],
  };
}

export function GetReturnRefundQuoteResponseToJSON(value?: GetReturnRefundQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'returnId': value.returnId,
    'orderId': value.orderId,
    'policy': GetReturnRefundQuoteResponsePolicyToJSON(value.policy),
    'refundIssuedAt': value.refundIssuedAt === undefined ? undefined : (value.refundIssuedAt === null ? null : value.refundIssuedAt.toISOString()),
    'capCents': value.capCents,
    'refundedCents': value.refundedCents,
    'remainingCents': value.remainingCents,
    'restockingFeeCents': value.restockingFeeCents,
    'refundCents': value.refundCents,
  };
}

