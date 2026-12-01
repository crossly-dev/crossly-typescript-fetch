export interface ListVaultMarketPredictionComboRfqsItemQuotes {
	id: string;
	priceCents: number;
	firmUntil: string;
	status: string;
	firm: boolean;
	yours: boolean;
	withinLimit?: boolean | null;
}
export function ListVaultMarketPredictionComboRfqsItemQuotesFromJSON(json: any): ListVaultMarketPredictionComboRfqsItemQuotes {
	return ListVaultMarketPredictionComboRfqsItemQuotesFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionComboRfqsItemQuotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionComboRfqsItemQuotes {
	if (json == null) return json;
	return {
		'id': json['id'],
		'priceCents': json['priceCents'],
		'firmUntil': json['firmUntil'],
		'status': json['status'],
		'firm': json['firm'],
		'yours': json['yours'],
		'withinLimit': json['withinLimit'] ?? undefined,
	};
}
export function ListVaultMarketPredictionComboRfqsItemQuotesToJSON(value?: ListVaultMarketPredictionComboRfqsItemQuotes | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'priceCents': value.priceCents,
		'firmUntil': value.firmUntil,
		'status': value.status,
		'firm': value.firm,
		'yours': value.yours,
		'withinLimit': value.withinLimit,
	};
}
