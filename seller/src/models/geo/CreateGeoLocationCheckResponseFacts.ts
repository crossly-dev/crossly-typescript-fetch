/** The buyer address as the rules saw it. */
export interface CreateGeoLocationCheckResponseFacts {
	country: string;
	state?: string | null;
	territory?: string | null;
	postalCompact?: string | null;
	zip5?: string | null;
	cbsa?: string | null;
	csa?: string | null;
	metroStatus: CreateGeoLocationCheckResponseFactsMetroStatusEnum;
	isPoBox: boolean;
	/** A full address, including a postal code where the country has one. */
	complete: boolean;
}
export enum CreateGeoLocationCheckResponseFactsMetroStatusEnum {
	Known = 'known',
	Unmapped = 'unmapped',
	NoZip = 'no_zip'
}
export function CreateGeoLocationCheckResponseFactsFromJSON(json: any): CreateGeoLocationCheckResponseFacts {
	return CreateGeoLocationCheckResponseFactsFromJSONTyped(json, false);
}
export function CreateGeoLocationCheckResponseFactsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckResponseFacts {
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
export function CreateGeoLocationCheckResponseFactsToJSON(value?: CreateGeoLocationCheckResponseFacts | null): any {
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
