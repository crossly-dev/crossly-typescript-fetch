import { CreateWholesaleInvoiceSendResponseData, CreateWholesaleInvoiceSendResponseDataFromJSON, CreateWholesaleInvoiceSendResponseDataToJSON } from './CreateWholesaleInvoiceSendResponseData.ts';
export interface CreateWholesaleInvoiceSendResponse {
	data: CreateWholesaleInvoiceSendResponseData;
}
export function CreateWholesaleInvoiceSendResponseFromJSON(json: any): CreateWholesaleInvoiceSendResponse {
	return CreateWholesaleInvoiceSendResponseFromJSONTyped(json, false);
}
export function CreateWholesaleInvoiceSendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceSendResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleInvoiceSendResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleInvoiceSendResponseToJSON(value?: CreateWholesaleInvoiceSendResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleInvoiceSendResponseDataToJSON(value.data),
	};
}
