export interface CreateVaultMarketPredictionMakerQuoteResponseQuotes {
	marketId: string;
	error?: string | null;
}
export function CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSON(json: any): CreateVaultMarketPredictionMakerQuoteResponseQuotes {
	return CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionMakerQuoteResponseQuotes {
	if (json == null) return json;
	return {
		'marketId': json['marketId'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateVaultMarketPredictionMakerQuoteResponseQuotesToJSON(value?: CreateVaultMarketPredictionMakerQuoteResponseQuotes | null): any {
	if (value == null) return value;
	return {
		'marketId': value.marketId,
		'error': value.error,
	};
}
