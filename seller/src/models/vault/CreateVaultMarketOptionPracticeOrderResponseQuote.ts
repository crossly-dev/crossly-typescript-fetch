export interface CreateVaultMarketOptionPracticeOrderResponseQuote {
	bidCents: number;
	askCents: number;
	theoCents: number;
}
export function CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSON(json: any): CreateVaultMarketOptionPracticeOrderResponseQuote {
	return CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionPracticeOrderResponseQuote {
	if (json == null) return json;
	return {
		'bidCents': json['bidCents'],
		'askCents': json['askCents'],
		'theoCents': json['theoCents'],
	};
}
export function CreateVaultMarketOptionPracticeOrderResponseQuoteToJSON(value?: CreateVaultMarketOptionPracticeOrderResponseQuote | null): any {
	if (value == null) return value;
	return {
		'bidCents': value.bidCents,
		'askCents': value.askCents,
		'theoCents': value.theoCents,
	};
}
