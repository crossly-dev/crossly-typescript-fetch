export interface CreateBuyerCheckoutRequestPickupPointAddress {
	line1: string;
	city: string;
	state: string;
	zip: string;
	country: string;
	line2?: string | null;
}
export function CreateBuyerCheckoutRequestPickupPointAddressFromJSON(json: any): CreateBuyerCheckoutRequestPickupPointAddress {
	return CreateBuyerCheckoutRequestPickupPointAddressFromJSONTyped(json, false);
}
export function CreateBuyerCheckoutRequestPickupPointAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCheckoutRequestPickupPointAddress {
	if (json == null) return json;
	return {
		'line1': json['line1'],
		'city': json['city'],
		'state': json['state'],
		'zip': json['zip'],
		'country': json['country'],
		'line2': json['line2'] ?? undefined,
	};
}
export function CreateBuyerCheckoutRequestPickupPointAddressToJSON(value?: CreateBuyerCheckoutRequestPickupPointAddress | null): any {
	if (value == null) return value;
	return {
		'line1': value.line1,
		'city': value.city,
		'state': value.state,
		'zip': value.zip,
		'country': value.country,
		'line2': value.line2,
	};
}
