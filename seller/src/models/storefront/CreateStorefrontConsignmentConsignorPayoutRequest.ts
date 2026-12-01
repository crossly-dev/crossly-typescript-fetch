export interface CreateStorefrontConsignmentConsignorPayoutRequest {
	amountCents: number;
	method?: CreateStorefrontConsignmentConsignorPayoutRequestMethodEnum;
	/** The Stripe transfer (tr_…) when the money went through Stripe Connect. */
	stripeTransferId?: string | null;
	note?: string | null;
	paidAt?: string;
}
export enum CreateStorefrontConsignmentConsignorPayoutRequestMethodEnum {
	Manual = 'manual',
	StripeConnectTransfer = 'stripe_connect_transfer'
}
export function CreateStorefrontConsignmentConsignorPayoutRequestFromJSON(json: any): CreateStorefrontConsignmentConsignorPayoutRequest {
	return CreateStorefrontConsignmentConsignorPayoutRequestFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorPayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorPayoutRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'method': json['method'] ?? undefined,
		'stripeTransferId': json['stripeTransferId'] ?? undefined,
		'note': json['note'] ?? undefined,
		'paidAt': json['paidAt'] ?? undefined,
	};
}
export function CreateStorefrontConsignmentConsignorPayoutRequestToJSON(value?: CreateStorefrontConsignmentConsignorPayoutRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'method': value.method,
		'stripeTransferId': value.stripeTransferId,
		'note': value.note,
		'paidAt': value.paidAt,
	};
}
