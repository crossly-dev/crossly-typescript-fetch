import { BuyerWholesaleQuoteResponseData, BuyerWholesaleQuoteResponseDataFromJSON, BuyerWholesaleQuoteResponseDataToJSON } from './BuyerWholesaleQuoteResponseData.ts';
export interface BuyerWholesaleQuoteResponse {
	data: BuyerWholesaleQuoteResponseData;
}
export function BuyerWholesaleQuoteResponseFromJSON(json: any): BuyerWholesaleQuoteResponse {
	return BuyerWholesaleQuoteResponseFromJSONTyped(json, false);
}
export function BuyerWholesaleQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleQuoteResponse {
	if (json == null) return json;
	return {
		'data': BuyerWholesaleQuoteResponseDataFromJSON(json['data']),
	};
}
export function BuyerWholesaleQuoteResponseToJSON(value?: BuyerWholesaleQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': BuyerWholesaleQuoteResponseDataToJSON(value.data),
	};
}
