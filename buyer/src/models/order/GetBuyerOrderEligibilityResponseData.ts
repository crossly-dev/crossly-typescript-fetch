import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerOrderEligibilityResponseDataInr,
  GetBuyerOrderEligibilityResponseDataInrFromJSON,
  GetBuyerOrderEligibilityResponseDataInrFromJSONTyped,
  GetBuyerOrderEligibilityResponseDataInrToJSON,
} from './GetBuyerOrderEligibilityResponseDataInr.ts';

export interface GetBuyerOrderEligibilityResponseData {
  orderId: string;
  status: string;
  canCancel: boolean;
  canMarkReceived: boolean;
  canLeaveFeedback: boolean;
  /**
   * Present when you already left feedback — revise it by this id.
   */
  feedbackId?: string | null;
  inr: GetBuyerOrderEligibilityResponseDataInr;
  shippedAt?: string | null;
  deliveredAt?: string | null;
  estimatedDelivery?: string | null;
  /**
   * Not delivered by this date → refunded automatically (no case needed).
   */
  lateRefundBy?: string | null;
  buyerReceivedAt?: string | null;
  protectionEndsAt?: string | null;
  refundedAt?: string | null;
}

export function GetBuyerOrderEligibilityResponseDataFromJSON(json: any): GetBuyerOrderEligibilityResponseData {
  return GetBuyerOrderEligibilityResponseDataFromJSONTyped(json, false);
}

export function GetBuyerOrderEligibilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderEligibilityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'status': json['status'],
    'canCancel': json['canCancel'],
    'canMarkReceived': json['canMarkReceived'],
    'canLeaveFeedback': json['canLeaveFeedback'],
    'feedbackId': !exists(json, 'feedbackId') ? undefined : json['feedbackId'],
    'inr': GetBuyerOrderEligibilityResponseDataInrFromJSON(json['inr']),
    'shippedAt': !exists(json, 'shippedAt') ? undefined : json['shippedAt'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
    'estimatedDelivery': !exists(json, 'estimatedDelivery') ? undefined : json['estimatedDelivery'],
    'lateRefundBy': !exists(json, 'lateRefundBy') ? undefined : json['lateRefundBy'],
    'buyerReceivedAt': !exists(json, 'buyerReceivedAt') ? undefined : json['buyerReceivedAt'],
    'protectionEndsAt': !exists(json, 'protectionEndsAt') ? undefined : json['protectionEndsAt'],
    'refundedAt': !exists(json, 'refundedAt') ? undefined : json['refundedAt'],
  };
}

export function GetBuyerOrderEligibilityResponseDataToJSON(value?: GetBuyerOrderEligibilityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'status': value.status,
    'canCancel': value.canCancel,
    'canMarkReceived': value.canMarkReceived,
    'canLeaveFeedback': value.canLeaveFeedback,
    'feedbackId': value.feedbackId,
    'inr': GetBuyerOrderEligibilityResponseDataInrToJSON(value.inr),
    'shippedAt': value.shippedAt,
    'deliveredAt': value.deliveredAt,
    'estimatedDelivery': value.estimatedDelivery,
    'lateRefundBy': value.lateRefundBy,
    'buyerReceivedAt': value.buyerReceivedAt,
    'protectionEndsAt': value.protectionEndsAt,
    'refundedAt': value.refundedAt,
  };
}

