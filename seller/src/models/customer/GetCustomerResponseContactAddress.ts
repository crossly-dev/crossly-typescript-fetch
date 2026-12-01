export interface GetCustomerResponseContactAddress {
	line1?: string | null;
	line2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
}
export function GetCustomerResponseContactAddressFromJSON(json: any): GetCustomerResponseContactAddress {
	return GetCustomerResponseContactAddressFromJSONTyped(json, false);
}
export function GetCustomerResponseContactAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseContactAddress {
	if (json == null) return json;
	return {
		'line1': json['line1'] ?? undefined,
		'line2': json['line2'] ?? undefined,
		'city': json['city'] ?? undefined,
		'state': json['state'] ?? undefined,
		'zip': json['zip'] ?? undefined,
		'country': json['country'] ?? undefined,
	};
}
export function GetCustomerResponseContactAddressToJSON(value?: GetCustomerResponseContactAddress | null): any {
	if (value == null) return value;
	return {
		'line1': value.line1,
		'line2': value.line2,
		'city': value.city,
		'state': value.state,
		'zip': value.zip,
		'country': value.country,
	};
}
