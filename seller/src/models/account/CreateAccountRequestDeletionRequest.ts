export interface CreateAccountRequestDeletionRequest {
	reason?: string;
	/** The account's email address, typed: the same confirmation the dashboard asks for. */
	confirmEmail?: string;
}
export function CreateAccountRequestDeletionRequestFromJSON(json: any): CreateAccountRequestDeletionRequest {
	return CreateAccountRequestDeletionRequestFromJSONTyped(json, false);
}
export function CreateAccountRequestDeletionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountRequestDeletionRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'] ?? undefined,
		'confirmEmail': json['confirmEmail'] ?? undefined,
	};
}
export function CreateAccountRequestDeletionRequestToJSON(value?: CreateAccountRequestDeletionRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'confirmEmail': value.confirmEmail,
	};
}
