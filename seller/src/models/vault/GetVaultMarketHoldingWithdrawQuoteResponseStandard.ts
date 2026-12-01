export interface GetVaultMarketHoldingWithdrawQuoteResponseStandard {
	shippingCents: number;
	storageCents: number;
	earlyWithdrawCents: number;
	feeCents: number;
}
export function GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSON(json: any): GetVaultMarketHoldingWithdrawQuoteResponseStandard {
	return GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSONTyped(json, false);
}
export function GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHoldingWithdrawQuoteResponseStandard {
	if (json == null) return json;
	return {
		'shippingCents': json['shippingCents'],
		'storageCents': json['storageCents'],
		'earlyWithdrawCents': json['earlyWithdrawCents'],
		'feeCents': json['feeCents'],
	};
}
export function GetVaultMarketHoldingWithdrawQuoteResponseStandardToJSON(value?: GetVaultMarketHoldingWithdrawQuoteResponseStandard | null): any {
	if (value == null) return value;
	return {
		'shippingCents': value.shippingCents,
		'storageCents': value.storageCents,
		'earlyWithdrawCents': value.earlyWithdrawCents,
		'feeCents': value.feeCents,
	};
}
