export interface CreateFundingDrawQuoteRequest {
	amountCents: number;
}
export function CreateFundingDrawQuoteRequestFromJSON(json: any): CreateFundingDrawQuoteRequest {
	return CreateFundingDrawQuoteRequestFromJSONTyped(json, false);
}
export function CreateFundingDrawQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawQuoteRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
	};
}
export function CreateFundingDrawQuoteRequestToJSON(value?: CreateFundingDrawQuoteRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
	};
}
