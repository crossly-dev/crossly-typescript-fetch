export interface UpdateListingCustomResponseData {
	listingId: string;
	hsCode?: string | null;
	countryOfOrigin?: string | null;
	restrictedCountries: Array<string>;
}
export function UpdateListingCustomResponseDataFromJSON(json: any): UpdateListingCustomResponseData {
	return UpdateListingCustomResponseDataFromJSONTyped(json, false);
}
export function UpdateListingCustomResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomResponseData {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'hsCode': json['hsCode'] ?? undefined,
		'countryOfOrigin': json['countryOfOrigin'] ?? undefined,
		'restrictedCountries': json['restrictedCountries'],
	};
}
export function UpdateListingCustomResponseDataToJSON(value?: UpdateListingCustomResponseData | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'hsCode': value.hsCode,
		'countryOfOrigin': value.countryOfOrigin,
		'restrictedCountries': value.restrictedCountries,
	};
}
