import { CreateCustomerSendCouponResponseCoupon, CreateCustomerSendCouponResponseCouponFromJSON, CreateCustomerSendCouponResponseCouponToJSON } from './CreateCustomerSendCouponResponseCoupon.ts';
export interface CreateCustomerSendCouponResponse {
	coupon: CreateCustomerSendCouponResponseCoupon;
	/** True when the reply was written into the thread (it then settles like any reply). */
	sent: boolean;
	messageId?: string | null;
	conversationId?: string | null;
	body: string;
}
export function CreateCustomerSendCouponResponseFromJSON(json: any): CreateCustomerSendCouponResponse {
	return CreateCustomerSendCouponResponseFromJSONTyped(json, false);
}
export function CreateCustomerSendCouponResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerSendCouponResponse {
	if (json == null) return json;
	return {
		'coupon': CreateCustomerSendCouponResponseCouponFromJSON(json['coupon']),
		'sent': json['sent'],
		'messageId': json['messageId'] ?? undefined,
		'conversationId': json['conversationId'] ?? undefined,
		'body': json['body'],
	};
}
export function CreateCustomerSendCouponResponseToJSON(value?: CreateCustomerSendCouponResponse | null): any {
	if (value == null) return value;
	return {
		'coupon': CreateCustomerSendCouponResponseCouponToJSON(value.coupon),
		'sent': value.sent,
		'messageId': value.messageId,
		'conversationId': value.conversationId,
		'body': value.body,
	};
}
