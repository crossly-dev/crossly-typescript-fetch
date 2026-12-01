export interface CreateGeoLocationCheckRequestAddress {
	country: string;
	state?: string | null;
	zip?: string | null;
	street1?: string | null;
	street2?: string | null;
}
export function CreateGeoLocationCheckRequestAddressFromJSON(json: any): CreateGeoLocationCheckRequestAddress {
	return CreateGeoLocationCheckRequestAddressFromJSONTyped(json, false);
}
export function CreateGeoLocationCheckRequestAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckRequestAddress {
	if (json == null) return json;
	return {
		'country': json['country'],
		'state': json['state'] ?? undefined,
		'zip': json['zip'] ?? undefined,
		'street1': json['street1'] ?? undefined,
		'street2': json['street2'] ?? undefined,
	};
}
export function CreateGeoLocationCheckRequestAddressToJSON(value?: CreateGeoLocationCheckRequestAddress | null): any {
	if (value == null) return value;
	return {
		'country': value.country,
		'state': value.state,
		'zip': value.zip,
		'street1': value.street1,
		'street2': value.street2,
	};
}
