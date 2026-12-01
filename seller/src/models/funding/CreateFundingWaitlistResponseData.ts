export interface CreateFundingWaitlistResponseData {
	joinedAt: string;
	requestedAmountCents?: number | null;
	notifiedAt?: string | null;
}
export function CreateFundingWaitlistResponseDataFromJSON(json: any): CreateFundingWaitlistResponseData {
	return CreateFundingWaitlistResponseDataFromJSONTyped(json, false);
}
export function CreateFundingWaitlistResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingWaitlistResponseData {
	if (json == null) return json;
	return {
		'joinedAt': json['joinedAt'],
		'requestedAmountCents': json['requestedAmountCents'] ?? undefined,
		'notifiedAt': json['notifiedAt'] ?? undefined,
	};
}
export function CreateFundingWaitlistResponseDataToJSON(value?: CreateFundingWaitlistResponseData | null): any {
	if (value == null) return value;
	return {
		'joinedAt': value.joinedAt,
		'requestedAmountCents': value.requestedAmountCents,
		'notifiedAt': value.notifiedAt,
	};
}
