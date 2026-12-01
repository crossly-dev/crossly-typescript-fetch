export interface CreateOrderPickupRequestAddress {
	street1: string;
	city: string;
	state: string;
	zip: string;
	country?: string;
}
export function CreateOrderPickupRequestAddressFromJSON(json: any): CreateOrderPickupRequestAddress {
	return CreateOrderPickupRequestAddressFromJSONTyped(json, false);
}
export function CreateOrderPickupRequestAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupRequestAddress {
	if (json == null) return json;
	return {
		'street1': json['street1'],
		'city': json['city'],
		'state': json['state'],
		'zip': json['zip'],
		'country': json['country'] ?? undefined,
	};
}
export function CreateOrderPickupRequestAddressToJSON(value?: CreateOrderPickupRequestAddress | null): any {
	if (value == null) return value;
	return {
		'street1': value.street1,
		'city': value.city,
		'state': value.state,
		'zip': value.zip,
		'country': value.country,
	};
}
