export interface CreateFundingWaitlistRequest {
	requestedAmountCents?: number | null;
}
export function CreateFundingWaitlistRequestFromJSON(json: any): CreateFundingWaitlistRequest {
	return CreateFundingWaitlistRequestFromJSONTyped(json, false);
}
export function CreateFundingWaitlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingWaitlistRequest {
	if (json == null) return json;
	return {
		'requestedAmountCents': json['requestedAmountCents'] ?? undefined,
	};
}
export function CreateFundingWaitlistRequestToJSON(value?: CreateFundingWaitlistRequest | null): any {
	if (value == null) return value;
	return {
		'requestedAmountCents': value.requestedAmountCents,
	};
}
