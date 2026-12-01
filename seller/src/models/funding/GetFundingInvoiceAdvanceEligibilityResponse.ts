import { GetFundingInvoiceAdvanceEligibilityResponseData, GetFundingInvoiceAdvanceEligibilityResponseDataFromJSON, GetFundingInvoiceAdvanceEligibilityResponseDataToJSON } from './GetFundingInvoiceAdvanceEligibilityResponseData.ts';
export interface GetFundingInvoiceAdvanceEligibilityResponse {
	data: GetFundingInvoiceAdvanceEligibilityResponseData;
}
export function GetFundingInvoiceAdvanceEligibilityResponseFromJSON(json: any): GetFundingInvoiceAdvanceEligibilityResponse {
	return GetFundingInvoiceAdvanceEligibilityResponseFromJSONTyped(json, false);
}
export function GetFundingInvoiceAdvanceEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingInvoiceAdvanceEligibilityResponse {
	if (json == null) return json;
	return {
		'data': GetFundingInvoiceAdvanceEligibilityResponseDataFromJSON(json['data']),
	};
}
export function GetFundingInvoiceAdvanceEligibilityResponseToJSON(value?: GetFundingInvoiceAdvanceEligibilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingInvoiceAdvanceEligibilityResponseDataToJSON(value.data),
	};
}
