import { OrderIdError, OrderIdErrorFromJSON, OrderIdErrorToJSON } from '../common/OrderIdError.ts';
export interface CreateVaultMarketProQuoteResponse {
	bookKey: string;
	bid: OrderIdError;
	ask: OrderIdError;
}
export function CreateVaultMarketProQuoteResponseFromJSON(json: any): CreateVaultMarketProQuoteResponse {
	return CreateVaultMarketProQuoteResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketProQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProQuoteResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'bid': OrderIdErrorFromJSON(json['bid']),
		'ask': OrderIdErrorFromJSON(json['ask']),
	};
}
export function CreateVaultMarketProQuoteResponseToJSON(value?: CreateVaultMarketProQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'bid': OrderIdErrorToJSON(value.bid),
		'ask': OrderIdErrorToJSON(value.ask),
	};
}
