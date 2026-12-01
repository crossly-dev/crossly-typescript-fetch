/** What the browser itself last reported, when it has reported at all. */
export interface GetConnectionHealthResponseAccountsBrowser {
	observations: Array<{ [key: string]: any; }>;
	cookieCount: number;
	extensionVersion?: string | null;
	observedAt: string;
	observedAgo: string;
}
export function GetConnectionHealthResponseAccountsBrowserFromJSON(json: any): GetConnectionHealthResponseAccountsBrowser {
	return GetConnectionHealthResponseAccountsBrowserFromJSONTyped(json, false);
}
export function GetConnectionHealthResponseAccountsBrowserFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponseAccountsBrowser {
	if (json == null) return json;
	return {
		'observations': json['observations'],
		'cookieCount': json['cookieCount'],
		'extensionVersion': json['extensionVersion'] ?? undefined,
		'observedAt': json['observedAt'],
		'observedAgo': json['observedAgo'],
	};
}
export function GetConnectionHealthResponseAccountsBrowserToJSON(value?: GetConnectionHealthResponseAccountsBrowser | null): any {
	if (value == null) return value;
	return {
		'observations': value.observations,
		'cookieCount': value.cookieCount,
		'extensionVersion': value.extensionVersion,
		'observedAt': value.observedAt,
		'observedAgo': value.observedAgo,
	};
}
