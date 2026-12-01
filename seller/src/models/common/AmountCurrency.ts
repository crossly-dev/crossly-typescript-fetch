export interface AmountCurrency {
	amount: number;
	currency: string;
}
export function AmountCurrencyFromJSON(json: any): AmountCurrency {
	return AmountCurrencyFromJSONTyped(json, false);
}
export function AmountCurrencyFromJSONTyped(json: any, ignoreDiscriminator: boolean): AmountCurrency {
	if (json == null) return json;
	return {
		'amount': json['amount'],
		'currency': json['currency'],
	};
}
export function AmountCurrencyToJSON(value?: AmountCurrency | null): any {
	if (value == null) return value;
	return {
		'amount': value.amount,
		'currency': value.currency,
	};
}
