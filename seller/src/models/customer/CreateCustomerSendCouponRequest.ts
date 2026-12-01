import { exists } from '../../runtime.ts';
import { CreateCustomerSendCouponRequestQuick, CreateCustomerSendCouponRequestQuickFromJSON, CreateCustomerSendCouponRequestQuickToJSON } from './CreateCustomerSendCouponRequestQuick.ts';
export interface CreateCustomerSendCouponRequest {
	/** The buyer's thread; omitted = the code is made, not sent. */
	conversationId?: string;
	/** A single-use copy of this code of yours. */
	discountCodeId?: string;
	quick?: CreateCustomerSendCouponRequestQuick;
	/** With discountCodeId: end sooner. */
	expiresDays?: number;
	/** `{code}` and `{expires}` are filled in. */
	message?: string;
}
export function CreateCustomerSendCouponRequestFromJSON(json: any): CreateCustomerSendCouponRequest {
	return CreateCustomerSendCouponRequestFromJSONTyped(json, false);
}
export function CreateCustomerSendCouponRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerSendCouponRequest {
	if (json == null) return json;
	return {
		'conversationId': json['conversationId'] ?? undefined,
		'discountCodeId': json['discountCodeId'] ?? undefined,
		'quick': !exists(json, 'quick') ? undefined : CreateCustomerSendCouponRequestQuickFromJSON(json['quick']),
		'expiresDays': json['expiresDays'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function CreateCustomerSendCouponRequestToJSON(value?: CreateCustomerSendCouponRequest | null): any {
	if (value == null) return value;
	return {
		'conversationId': value.conversationId,
		'discountCodeId': value.discountCodeId,
		'quick': CreateCustomerSendCouponRequestQuickToJSON(value.quick),
		'expiresDays': value.expiresDays,
		'message': value.message,
	};
}
