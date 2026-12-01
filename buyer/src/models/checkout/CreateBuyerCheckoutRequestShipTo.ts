/**
 * Omitted for local pickup: nothing is being posted. `state` and `zip` are
 * required where the country needs them (US: both; GB: a postcode, no
 * state) — see GET /api/v1/reference/countries.
 */
export interface CreateBuyerCheckoutRequestShipTo {
	name: string;
	street1: string;
	city: string;
	street2?: string;
	state?: string;
	zip?: string;
	country?: string;
	/** Needed for a same-day courier (services/courier.ts); optional otherwise. */
	phone?: string;
}
export function CreateBuyerCheckoutRequestShipToFromJSON(json: any): CreateBuyerCheckoutRequestShipTo {
	return CreateBuyerCheckoutRequestShipToFromJSONTyped(json, false);
}
export function CreateBuyerCheckoutRequestShipToFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCheckoutRequestShipTo {
	if (json == null) return json;
	return {
		'name': json['name'],
		'street1': json['street1'],
		'city': json['city'],
		'street2': json['street2'] ?? undefined,
		'state': json['state'] ?? undefined,
		'zip': json['zip'] ?? undefined,
		'country': json['country'] ?? undefined,
		'phone': json['phone'] ?? undefined,
	};
}
export function CreateBuyerCheckoutRequestShipToToJSON(value?: CreateBuyerCheckoutRequestShipTo | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'street1': value.street1,
		'city': value.city,
		'street2': value.street2,
		'state': value.state,
		'zip': value.zip,
		'country': value.country,
		'phone': value.phone,
	};
}
