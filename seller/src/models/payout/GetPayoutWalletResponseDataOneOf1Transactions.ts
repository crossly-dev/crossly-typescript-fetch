export interface GetPayoutWalletResponseDataOneOf1Transactions {
	id: string;
	/** Stripe balance-transaction type: charge, payment, transfer, payout, refund, adjustment, stripe_fee… */
	type: string;
	description?: string | null;
	amountCents: number;
	feeCents: number;
	netCents: number;
	currency: string;
	/** `available` or `pending`. */
	status: string;
	createdAt: string;
	availableOn: string;
}
export function GetPayoutWalletResponseDataOneOf1TransactionsFromJSON(json: any): GetPayoutWalletResponseDataOneOf1Transactions {
	return GetPayoutWalletResponseDataOneOf1TransactionsFromJSONTyped(json, false);
}
export function GetPayoutWalletResponseDataOneOf1TransactionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseDataOneOf1Transactions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'type': json['type'],
		'description': json['description'] ?? undefined,
		'amountCents': json['amountCents'],
		'feeCents': json['feeCents'],
		'netCents': json['netCents'],
		'currency': json['currency'],
		'status': json['status'],
		'createdAt': json['createdAt'],
		'availableOn': json['availableOn'],
	};
}
export function GetPayoutWalletResponseDataOneOf1TransactionsToJSON(value?: GetPayoutWalletResponseDataOneOf1Transactions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'type': value.type,
		'description': value.description,
		'amountCents': value.amountCents,
		'feeCents': value.feeCents,
		'netCents': value.netCents,
		'currency': value.currency,
		'status': value.status,
		'createdAt': value.createdAt,
		'availableOn': value.availableOn,
	};
}
