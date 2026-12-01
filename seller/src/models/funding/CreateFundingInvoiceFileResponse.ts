import { CreateFundingInvoiceFileResponseData, CreateFundingInvoiceFileResponseDataFromJSON, CreateFundingInvoiceFileResponseDataToJSON } from './CreateFundingInvoiceFileResponseData.ts';
export interface CreateFundingInvoiceFileResponse {
	data: CreateFundingInvoiceFileResponseData;
}
export function CreateFundingInvoiceFileResponseFromJSON(json: any): CreateFundingInvoiceFileResponse {
	return CreateFundingInvoiceFileResponseFromJSONTyped(json, false);
}
export function CreateFundingInvoiceFileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingInvoiceFileResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingInvoiceFileResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingInvoiceFileResponseToJSON(value?: CreateFundingInvoiceFileResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingInvoiceFileResponseDataToJSON(value.data),
	};
}
