export interface CreateAccountCancelDeletionResponse {
	cancelled: boolean;
	billingResumed: boolean;
}
export function CreateAccountCancelDeletionResponseFromJSON(json: any): CreateAccountCancelDeletionResponse {
	return CreateAccountCancelDeletionResponseFromJSONTyped(json, false);
}
export function CreateAccountCancelDeletionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountCancelDeletionResponse {
	if (json == null) return json;
	return {
		'cancelled': json['cancelled'],
		'billingResumed': json['billingResumed'],
	};
}
export function CreateAccountCancelDeletionResponseToJSON(value?: CreateAccountCancelDeletionResponse | null): any {
	if (value == null) return value;
	return {
		'cancelled': value.cancelled,
		'billingResumed': value.billingResumed,
	};
}
