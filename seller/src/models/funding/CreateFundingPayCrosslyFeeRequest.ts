export interface CreateFundingPayCrosslyFeeRequest {
	invoiceId: string;
}
export function CreateFundingPayCrosslyFeeRequestFromJSON(json: any): CreateFundingPayCrosslyFeeRequest {
	return CreateFundingPayCrosslyFeeRequestFromJSONTyped(json, false);
}
export function CreateFundingPayCrosslyFeeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayCrosslyFeeRequest {
	if (json == null) return json;
	return {
		'invoiceId': json['invoiceId'],
	};
}
export function CreateFundingPayCrosslyFeeRequestToJSON(value?: CreateFundingPayCrosslyFeeRequest | null): any {
	if (value == null) return value;
	return {
		'invoiceId': value.invoiceId,
	};
}
