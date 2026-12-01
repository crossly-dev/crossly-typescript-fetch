export interface TermsVersionResponse {
	termsVersion: string;
}
export function TermsVersionResponseFromJSON(json: any): TermsVersionResponse {
	return TermsVersionResponseFromJSONTyped(json, false);
}
export function TermsVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): TermsVersionResponse {
	if (json == null) return json;
	return {
		'termsVersion': json['termsVersion'],
	};
}
export function TermsVersionResponseToJSON(value?: TermsVersionResponse | null): any {
	if (value == null) return value;
	return {
		'termsVersion': value.termsVersion,
	};
}
