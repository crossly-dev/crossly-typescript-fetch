/** requires_input only: the last try failed and the person can try again on the same link. Null otherwise. */
export interface GetAccountIdentityVerificationResponseDataLastError {
	code: string;
	/** The service's reason in words (e.g. "The document was unreadable"), when it gave one. */
	reason?: string | null;
}
export function GetAccountIdentityVerificationResponseDataLastErrorFromJSON(json: any): GetAccountIdentityVerificationResponseDataLastError {
	return GetAccountIdentityVerificationResponseDataLastErrorFromJSONTyped(json, false);
}
export function GetAccountIdentityVerificationResponseDataLastErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountIdentityVerificationResponseDataLastError {
	if (json == null) return json;
	return {
		'code': json['code'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetAccountIdentityVerificationResponseDataLastErrorToJSON(value?: GetAccountIdentityVerificationResponseDataLastError | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'reason': value.reason,
	};
}
