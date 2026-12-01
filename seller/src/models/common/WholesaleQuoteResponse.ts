import { ListWholesaleQuotesItem, ListWholesaleQuotesItemFromJSON, ListWholesaleQuotesItemToJSON } from '../wholesale/ListWholesaleQuotesItem.ts';
export interface WholesaleQuoteResponse {
	data: ListWholesaleQuotesItem;
}
export function WholesaleQuoteResponseFromJSON(json: any): WholesaleQuoteResponse {
	return WholesaleQuoteResponseFromJSONTyped(json, false);
}
export function WholesaleQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleQuoteResponse {
	if (json == null) return json;
	return {
		'data': ListWholesaleQuotesItemFromJSON(json['data']),
	};
}
export function WholesaleQuoteResponseToJSON(value?: WholesaleQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWholesaleQuotesItemToJSON(value.data),
	};
}
