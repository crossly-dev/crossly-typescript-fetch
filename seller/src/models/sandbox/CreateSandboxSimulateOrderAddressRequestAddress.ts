export interface CreateSandboxSimulateOrderAddressRequestAddress {
	name: string;
	line1: string;
	city: string;
	state: string;
	zip: string;
	country: string;
	line2?: string;
	phone?: string;
}
export function CreateSandboxSimulateOrderAddressRequestAddressFromJSON(json: any): CreateSandboxSimulateOrderAddressRequestAddress {
	return CreateSandboxSimulateOrderAddressRequestAddressFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderAddressRequestAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderAddressRequestAddress {
	if (json == null) return json;
	return {
		'name': json['name'],
		'line1': json['line1'],
		'city': json['city'],
		'state': json['state'],
		'zip': json['zip'],
		'country': json['country'],
		'line2': json['line2'] ?? undefined,
		'phone': json['phone'] ?? undefined,
	};
}
export function CreateSandboxSimulateOrderAddressRequestAddressToJSON(value?: CreateSandboxSimulateOrderAddressRequestAddress | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'line1': value.line1,
		'city': value.city,
		'state': value.state,
		'zip': value.zip,
		'country': value.country,
		'line2': value.line2,
		'phone': value.phone,
	};
}
