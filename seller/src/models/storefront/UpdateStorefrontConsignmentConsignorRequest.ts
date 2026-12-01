export interface UpdateStorefrontConsignmentConsignorRequest {
	name?: string;
	email?: string | null;
	notes?: string | null;
	phone?: string | null;
	payoutMethod?: UpdateStorefrontConsignmentConsignorRequestPayoutMethodEnum;
	stripeAccountId?: string | null;
	defaultSplitBps?: number;
	archived?: boolean;
}
export enum UpdateStorefrontConsignmentConsignorRequestPayoutMethodEnum {
	Manual = 'manual',
	StripeConnectTransfer = 'stripe_connect_transfer'
}
export function UpdateStorefrontConsignmentConsignorRequestFromJSON(json: any): UpdateStorefrontConsignmentConsignorRequest {
	return UpdateStorefrontConsignmentConsignorRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontConsignmentConsignorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontConsignmentConsignorRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'email': json['email'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'phone': json['phone'] ?? undefined,
		'payoutMethod': json['payoutMethod'] ?? undefined,
		'stripeAccountId': json['stripeAccountId'] ?? undefined,
		'defaultSplitBps': json['defaultSplitBps'] ?? undefined,
		'archived': json['archived'] ?? undefined,
	};
}
export function UpdateStorefrontConsignmentConsignorRequestToJSON(value?: UpdateStorefrontConsignmentConsignorRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'email': value.email,
		'notes': value.notes,
		'phone': value.phone,
		'payoutMethod': value.payoutMethod,
		'stripeAccountId': value.stripeAccountId,
		'defaultSplitBps': value.defaultSplitBps,
		'archived': value.archived,
	};
}
