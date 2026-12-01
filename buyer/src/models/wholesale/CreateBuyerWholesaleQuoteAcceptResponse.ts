import { CreateBuyerWholesaleQuoteAcceptResponseData, CreateBuyerWholesaleQuoteAcceptResponseDataFromJSON, CreateBuyerWholesaleQuoteAcceptResponseDataToJSON } from './CreateBuyerWholesaleQuoteAcceptResponseData.ts';
export interface CreateBuyerWholesaleQuoteAcceptResponse {
	data: CreateBuyerWholesaleQuoteAcceptResponseData;
}
export function CreateBuyerWholesaleQuoteAcceptResponseFromJSON(json: any): CreateBuyerWholesaleQuoteAcceptResponse {
	return CreateBuyerWholesaleQuoteAcceptResponseFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleQuoteAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleQuoteAcceptResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWholesaleQuoteAcceptResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWholesaleQuoteAcceptResponseToJSON(value?: CreateBuyerWholesaleQuoteAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWholesaleQuoteAcceptResponseDataToJSON(value.data),
	};
}
