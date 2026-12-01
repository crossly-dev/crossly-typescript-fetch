import { GetFundingDrawInvoiceResponseData, GetFundingDrawInvoiceResponseDataFromJSON, GetFundingDrawInvoiceResponseDataToJSON } from './GetFundingDrawInvoiceResponseData.ts';
export interface GetFundingDrawInvoiceResponse {
	data: GetFundingDrawInvoiceResponseData;
}
export function GetFundingDrawInvoiceResponseFromJSON(json: any): GetFundingDrawInvoiceResponse {
	return GetFundingDrawInvoiceResponseFromJSONTyped(json, false);
}
export function GetFundingDrawInvoiceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingDrawInvoiceResponse {
	if (json == null) return json;
	return {
		'data': GetFundingDrawInvoiceResponseDataFromJSON(json['data']),
	};
}
export function GetFundingDrawInvoiceResponseToJSON(value?: GetFundingDrawInvoiceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingDrawInvoiceResponseDataToJSON(value.data),
	};
}
