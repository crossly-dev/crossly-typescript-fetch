export interface CreateWorldContestEntrySettlePaymentResponseData {
	paymentState: string;
}
export function CreateWorldContestEntrySettlePaymentResponseDataFromJSON(json: any): CreateWorldContestEntrySettlePaymentResponseData {
	return CreateWorldContestEntrySettlePaymentResponseDataFromJSONTyped(json, false);
}
export function CreateWorldContestEntrySettlePaymentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestEntrySettlePaymentResponseData {
	if (json == null) return json;
	return {
		'paymentState': json['paymentState'],
	};
}
export function CreateWorldContestEntrySettlePaymentResponseDataToJSON(value?: CreateWorldContestEntrySettlePaymentResponseData | null): any {
	if (value == null) return value;
	return {
		'paymentState': value.paymentState,
	};
}
