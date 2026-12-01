export interface CreateAccountReconfirmDeletionRequest {
	confirmEmail?: string;
}
export function CreateAccountReconfirmDeletionRequestFromJSON(json: any): CreateAccountReconfirmDeletionRequest {
	return CreateAccountReconfirmDeletionRequestFromJSONTyped(json, false);
}
export function CreateAccountReconfirmDeletionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountReconfirmDeletionRequest {
	if (json == null) return json;
	return {
		'confirmEmail': json['confirmEmail'] ?? undefined,
	};
}
export function CreateAccountReconfirmDeletionRequestToJSON(value?: CreateAccountReconfirmDeletionRequest | null): any {
	if (value == null) return value;
	return {
		'confirmEmail': value.confirmEmail,
	};
}
