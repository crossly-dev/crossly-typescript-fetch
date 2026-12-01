export interface UpdateListingCustomRequest {
	/** null clears. */
	hsCode?: string | null;
	/** ISO 3166-1 alpha-2; null clears. */
	countryOfOrigin?: string | null;
	/** Countries this item must not ship to. Unknown codes are dropped; [] clears. */
	restrictedCountries?: Array<string>;
}
export function UpdateListingCustomRequestFromJSON(json: any): UpdateListingCustomRequest {
	return UpdateListingCustomRequestFromJSONTyped(json, false);
}
export function UpdateListingCustomRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomRequest {
	if (json == null) return json;
	return {
		'hsCode': json['hsCode'] ?? undefined,
		'countryOfOrigin': json['countryOfOrigin'] ?? undefined,
		'restrictedCountries': json['restrictedCountries'] ?? undefined,
	};
}
export function UpdateListingCustomRequestToJSON(value?: UpdateListingCustomRequest | null): any {
	if (value == null) return value;
	return {
		'hsCode': value.hsCode,
		'countryOfOrigin': value.countryOfOrigin,
		'restrictedCountries': value.restrictedCountries,
	};
}
