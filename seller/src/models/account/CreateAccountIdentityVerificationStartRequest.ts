export interface CreateAccountIdentityVerificationStartRequest {
	returnPath?: string;
}
export function CreateAccountIdentityVerificationStartRequestFromJSON(json: any): CreateAccountIdentityVerificationStartRequest {
	return CreateAccountIdentityVerificationStartRequestFromJSONTyped(json, false);
}
export function CreateAccountIdentityVerificationStartRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountIdentityVerificationStartRequest {
	if (json == null) return json;
	return {
		'returnPath': json['returnPath'] ?? undefined,
	};
}
export function CreateAccountIdentityVerificationStartRequestToJSON(value?: CreateAccountIdentityVerificationStartRequest | null): any {
	if (value == null) return value;
	return {
		'returnPath': value.returnPath,
	};
}
