/** The default ship-from address, or null. Its country decides what counts as domestic. */
export interface GetStorefrontShippingResponseDataShipFrom {
	fullName: string;
	company?: string | null;
	street1: string;
	street2?: string | null;
	city: string;
	state: string;
	zip: string;
	country: string;
	phone?: string | null;
}
export function GetStorefrontShippingResponseDataShipFromFromJSON(json: any): GetStorefrontShippingResponseDataShipFrom {
	return GetStorefrontShippingResponseDataShipFromFromJSONTyped(json, false);
}
export function GetStorefrontShippingResponseDataShipFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontShippingResponseDataShipFrom {
	if (json == null) return json;
	return {
		'fullName': json['fullName'],
		'company': json['company'] ?? undefined,
		'street1': json['street1'],
		'street2': json['street2'] ?? undefined,
		'city': json['city'],
		'state': json['state'],
		'zip': json['zip'],
		'country': json['country'],
		'phone': json['phone'] ?? undefined,
	};
}
export function GetStorefrontShippingResponseDataShipFromToJSON(value?: GetStorefrontShippingResponseDataShipFrom | null): any {
	if (value == null) return value;
	return {
		'fullName': value.fullName,
		'company': value.company,
		'street1': value.street1,
		'street2': value.street2,
		'city': value.city,
		'state': value.state,
		'zip': value.zip,
		'country': value.country,
		'phone': value.phone,
	};
}
