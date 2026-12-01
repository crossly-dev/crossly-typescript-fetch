export interface CreateWorldContestJoinResponseDataPayment {
	clientSecret?: string | null;
}
export function CreateWorldContestJoinResponseDataPaymentFromJSON(json: any): CreateWorldContestJoinResponseDataPayment {
	return CreateWorldContestJoinResponseDataPaymentFromJSONTyped(json, false);
}
export function CreateWorldContestJoinResponseDataPaymentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestJoinResponseDataPayment {
	if (json == null) return json;
	return {
		'clientSecret': json['clientSecret'] ?? undefined,
	};
}
export function CreateWorldContestJoinResponseDataPaymentToJSON(value?: CreateWorldContestJoinResponseDataPayment | null): any {
	if (value == null) return value;
	return {
		'clientSecret': value.clientSecret,
	};
}
