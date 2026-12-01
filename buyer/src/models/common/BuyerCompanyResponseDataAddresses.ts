export interface BuyerCompanyResponseDataAddresses {
	id: string;
	label: string;
	name: string;
	line1: string;
	line2?: string | null;
	city: string;
	region: string;
	postalCode: string;
	country: string;
	phone?: string | null;
	isDefault?: boolean | null;
}
export function BuyerCompanyResponseDataAddressesFromJSON(json: any): BuyerCompanyResponseDataAddresses {
	return BuyerCompanyResponseDataAddressesFromJSONTyped(json, false);
}
export function BuyerCompanyResponseDataAddressesFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponseDataAddresses {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'name': json['name'],
		'line1': json['line1'],
		'line2': json['line2'] ?? undefined,
		'city': json['city'],
		'region': json['region'],
		'postalCode': json['postalCode'],
		'country': json['country'],
		'phone': json['phone'] ?? undefined,
		'isDefault': json['isDefault'] ?? undefined,
	};
}
export function BuyerCompanyResponseDataAddressesToJSON(value?: BuyerCompanyResponseDataAddresses | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'name': value.name,
		'line1': value.line1,
		'line2': value.line2,
		'city': value.city,
		'region': value.region,
		'postalCode': value.postalCode,
		'country': value.country,
		'phone': value.phone,
		'isDefault': value.isDefault,
	};
}
