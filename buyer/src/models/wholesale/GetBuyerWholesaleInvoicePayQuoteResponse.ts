import { GetBuyerWholesaleInvoicePayQuoteResponseData, GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSON, GetBuyerWholesaleInvoicePayQuoteResponseDataToJSON } from './GetBuyerWholesaleInvoicePayQuoteResponseData.ts';
export interface GetBuyerWholesaleInvoicePayQuoteResponse {
	data: GetBuyerWholesaleInvoicePayQuoteResponseData;
}
export function GetBuyerWholesaleInvoicePayQuoteResponseFromJSON(json: any): GetBuyerWholesaleInvoicePayQuoteResponse {
	return GetBuyerWholesaleInvoicePayQuoteResponseFromJSONTyped(json, false);
}
export function GetBuyerWholesaleInvoicePayQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleInvoicePayQuoteResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerWholesaleInvoicePayQuoteResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerWholesaleInvoicePayQuoteResponseToJSON(value?: GetBuyerWholesaleInvoicePayQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerWholesaleInvoicePayQuoteResponseDataToJSON(value.data),
	};
}
