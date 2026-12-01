import { CreateBuyerWholesaleInvoicePayLinkResponseData, CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSON, CreateBuyerWholesaleInvoicePayLinkResponseDataToJSON } from './CreateBuyerWholesaleInvoicePayLinkResponseData.ts';
export interface CreateBuyerWholesaleInvoicePayLinkResponse {
	data: CreateBuyerWholesaleInvoicePayLinkResponseData;
}
export function CreateBuyerWholesaleInvoicePayLinkResponseFromJSON(json: any): CreateBuyerWholesaleInvoicePayLinkResponse {
	return CreateBuyerWholesaleInvoicePayLinkResponseFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleInvoicePayLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleInvoicePayLinkResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerWholesaleInvoicePayLinkResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerWholesaleInvoicePayLinkResponseToJSON(value?: CreateBuyerWholesaleInvoicePayLinkResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerWholesaleInvoicePayLinkResponseDataToJSON(value.data),
	};
}
