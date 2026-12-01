/** The hub as the rules saw it, when consolidating. */
export interface CreateGeoLocationCheckResponseHubFacts {
	country: string;
	state?: string | null;
	territory?: string | null;
	postalCompact?: string | null;
	zip5?: string | null;
	cbsa?: string | null;
	csa?: string | null;
	metroStatus: CreateGeoLocationCheckResponseHubFactsMetroStatusEnum;
	isPoBox: boolean;
	/** A full address, including a postal code where the country has one. */
	complete: boolean;
}
export enum CreateGeoLocationCheckResponseHubFactsMetroStatusEnum {
	Known = 'known',
	Unmapped = 'unmapped',
	NoZip = 'no_zip'
}
export function CreateGeoLocationCheckResponseHubFactsFromJSON(json: any): CreateGeoLocationCheckResponseHubFacts {
	return CreateGeoLocationCheckResponseHubFactsFromJSONTyped(json, false);
}
export function CreateGeoLocationCheckResponseHubFactsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckResponseHubFacts {
	if (json == null) return json;
	return {
		'country': json['country'],
		'state': json['state'] ?? undefined,
		'territory': json['territory'] ?? undefined,
		'postalCompact': json['postalCompact'] ?? undefined,
		'zip5': json['zip5'] ?? undefined,
		'cbsa': json['cbsa'] ?? undefined,
		'csa': json['csa'] ?? undefined,
		'metroStatus': json['metroStatus'],
		'isPoBox': json['isPoBox'],
		'complete': json['complete'],
	};
}
export function CreateGeoLocationCheckResponseHubFactsToJSON(value?: CreateGeoLocationCheckResponseHubFacts | null): any {
	if (value == null) return value;
	return {
		'country': value.country,
		'state': value.state,
		'territory': value.territory,
		'postalCompact': value.postalCompact,
		'zip5': value.zip5,
		'cbsa': value.cbsa,
		'csa': value.csa,
		'metroStatus': value.metroStatus,
		'isPoBox': value.isPoBox,
		'complete': value.complete,
	};
}
