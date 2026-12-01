import { GetBuyerOrderEligibilityResponseDataInr, GetBuyerOrderEligibilityResponseDataInrFromJSON, GetBuyerOrderEligibilityResponseDataInrToJSON } from './GetBuyerOrderEligibilityResponseDataInr.ts';
export interface GetBuyerOrderEligibilityResponseData {
	orderId: string;
	status: string;
	canCancel: boolean;
	canMarkReceived: boolean;
	canLeaveFeedback: boolean;
	/** Present when you already left feedback — revise it by this id. */
	feedbackId?: string | null;
	inr: GetBuyerOrderEligibilityResponseDataInr;
	shippedAt?: string | null;
	deliveredAt?: string | null;
	estimatedDelivery?: string | null;
	/** Not delivered by this date → refunded automatically (no case needed). */
	lateRefundBy?: string | null;
	buyerReceivedAt?: string | null;
	protectionEndsAt?: string | null;
	refundedAt?: string | null;
}
export function GetBuyerOrderEligibilityResponseDataFromJSON(json: any): GetBuyerOrderEligibilityResponseData {
	return GetBuyerOrderEligibilityResponseDataFromJSONTyped(json, false);
}
export function GetBuyerOrderEligibilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderEligibilityResponseData {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'status': json['status'],
		'canCancel': json['canCancel'],
		'canMarkReceived': json['canMarkReceived'],
		'canLeaveFeedback': json['canLeaveFeedback'],
		'feedbackId': json['feedbackId'] ?? undefined,
		'inr': GetBuyerOrderEligibilityResponseDataInrFromJSON(json['inr']),
		'shippedAt': json['shippedAt'] ?? undefined,
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'estimatedDelivery': json['estimatedDelivery'] ?? undefined,
		'lateRefundBy': json['lateRefundBy'] ?? undefined,
		'buyerReceivedAt': json['buyerReceivedAt'] ?? undefined,
		'protectionEndsAt': json['protectionEndsAt'] ?? undefined,
		'refundedAt': json['refundedAt'] ?? undefined,
	};
}
export function GetBuyerOrderEligibilityResponseDataToJSON(value?: GetBuyerOrderEligibilityResponseData | null): any {
	if (value == null) return value;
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
