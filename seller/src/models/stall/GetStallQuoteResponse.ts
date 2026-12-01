import { GetStallQuoteResponseQuote, GetStallQuoteResponseQuoteFromJSON, GetStallQuoteResponseQuoteToJSON } from './GetStallQuoteResponseQuote.ts';
export interface GetStallQuoteResponse {
	quote: GetStallQuoteResponseQuote;
}
export function GetStallQuoteResponseFromJSON(json: any): GetStallQuoteResponse {
	return GetStallQuoteResponseFromJSONTyped(json, false);
}
export function GetStallQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallQuoteResponse {
	if (json == null) return json;
	return {
		'quote': GetStallQuoteResponseQuoteFromJSON(json['quote']),
	};
}
export function GetStallQuoteResponseToJSON(value?: GetStallQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'quote': GetStallQuoteResponseQuoteToJSON(value.quote),
	};
}
