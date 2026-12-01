export interface GetAdOffsiteResponseDataTerms {
	managementFeeBps: number;
	networks: Array<string>;
}
export function GetAdOffsiteResponseDataTermsFromJSON(json: any): GetAdOffsiteResponseDataTerms {
	return GetAdOffsiteResponseDataTermsFromJSONTyped(json, false);
}
export function GetAdOffsiteResponseDataTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteResponseDataTerms {
	if (json == null) return json;
	return {
		'managementFeeBps': json['managementFeeBps'],
		'networks': json['networks'],
	};
}
export function GetAdOffsiteResponseDataTermsToJSON(value?: GetAdOffsiteResponseDataTerms | null): any {
	if (value == null) return value;
	return {
		'managementFeeBps': value.managementFeeBps,
		'networks': value.networks,
	};
}
