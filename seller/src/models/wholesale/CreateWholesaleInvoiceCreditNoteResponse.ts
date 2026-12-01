import { CreateWholesaleInvoiceCreditNoteResponseData, CreateWholesaleInvoiceCreditNoteResponseDataFromJSON, CreateWholesaleInvoiceCreditNoteResponseDataToJSON } from './CreateWholesaleInvoiceCreditNoteResponseData.ts';
export interface CreateWholesaleInvoiceCreditNoteResponse {
	data: CreateWholesaleInvoiceCreditNoteResponseData;
}
export function CreateWholesaleInvoiceCreditNoteResponseFromJSON(json: any): CreateWholesaleInvoiceCreditNoteResponse {
	return CreateWholesaleInvoiceCreditNoteResponseFromJSONTyped(json, false);
}
export function CreateWholesaleInvoiceCreditNoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleInvoiceCreditNoteResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleInvoiceCreditNoteResponseToJSON(value?: CreateWholesaleInvoiceCreditNoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleInvoiceCreditNoteResponseDataToJSON(value.data),
	};
}
