import { CreateVaultMarketPredictionMakerQuoteResponseQuotes, CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSON, CreateVaultMarketPredictionMakerQuoteResponseQuotesToJSON } from './CreateVaultMarketPredictionMakerQuoteResponseQuotes.ts';
export interface CreateVaultMarketPredictionMakerQuoteResponse {
	quotes: Array<CreateVaultMarketPredictionMakerQuoteResponseQuotes>;
}
export function CreateVaultMarketPredictionMakerQuoteResponseFromJSON(json: any): CreateVaultMarketPredictionMakerQuoteResponse {
	return CreateVaultMarketPredictionMakerQuoteResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionMakerQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionMakerQuoteResponse {
	if (json == null) return json;
	return {
		'quotes': ((json['quotes'] as Array<any>).map(CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSON)),
	};
}
export function CreateVaultMarketPredictionMakerQuoteResponseToJSON(value?: CreateVaultMarketPredictionMakerQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'quotes': ((value.quotes as Array<any>).map(CreateVaultMarketPredictionMakerQuoteResponseQuotesToJSON)),
	};
}
