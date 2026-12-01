export interface UpdateStorefrontShippingRequestShipFrom {
	fullName: string;
	street1: string;
	city: string;
	company?: string | null;
	street2?: string | null;
	state?: string;
	zip?: string;
	/** ISO 3166-1 alpha-2; absent = US. */
	country?: string;
	phone?: string | null;
}
export function UpdateStorefrontShippingRequestShipFromFromJSON(json: any): UpdateStorefrontShippingRequestShipFrom {
	return UpdateStorefrontShippingRequestShipFromFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShipFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShipFrom {
	if (json == null) return json;
	return {
		'fullName': json['fullName'],
		'street1': json['street1'],
		'city': json['city'],
		'company': json['company'] ?? undefined,
		'street2': json['street2'] ?? undefined,
		'state': json['state'] ?? undefined,
		'zip': json['zip'] ?? undefined,
		'country': json['country'] ?? undefined,
		'phone': json['phone'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShipFromToJSON(value?: UpdateStorefrontShippingRequestShipFrom | null): any {
	if (value == null) return value;
	return {
		'fullName': value.fullName,
		'street1': value.street1,
		'city': value.city,
		'company': value.company,
		'street2': value.street2,
		'state': value.state,
		'zip': value.zip,
		'country': value.country,
		'phone': value.phone,
	};
}
