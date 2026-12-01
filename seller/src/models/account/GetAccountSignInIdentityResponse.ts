export interface GetAccountSignInIdentityResponse {
	available: boolean;
	provider: string;
	/** Linked sign-in providers as display names ('Google', 'Apple', …). */
	linkedProviders: Array<string>;
	hasPassword: boolean;
	passkeys: number;
	twoStep: boolean;
}
export function GetAccountSignInIdentityResponseFromJSON(json: any): GetAccountSignInIdentityResponse {
	return GetAccountSignInIdentityResponseFromJSONTyped(json, false);
}
export function GetAccountSignInIdentityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountSignInIdentityResponse {
	if (json == null) return json;
	return {
		'available': json['available'],
		'provider': json['provider'],
		'linkedProviders': json['linkedProviders'],
		'hasPassword': json['hasPassword'],
		'passkeys': json['passkeys'],
		'twoStep': json['twoStep'],
	};
}
export function GetAccountSignInIdentityResponseToJSON(value?: GetAccountSignInIdentityResponse | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'provider': value.provider,
		'linkedProviders': value.linkedProviders,
		'hasPassword': value.hasPassword,
		'passkeys': value.passkeys,
		'twoStep': value.twoStep,
	};
}
